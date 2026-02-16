const express = require('express');

const router = express.Router();

function parseUserId(rawUserId) {
  if (rawUserId == null) {
    return null;
  }
  const parsed = Number.parseInt(String(rawUserId), 10);
  if (Number.isNaN(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function stripXml(value = '') {
  return value
    .replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeXmlEntities(value = '') {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function fetchYouTubeVideos(query) {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    const fallbackVideos = [
      { id: 'H5v3kku4y6Q', title: `${query} fundamentals`, channel: 'freeCodeCamp.org' },
      { id: 'aircAruvnKk', title: `${query} explained visually`, channel: '3Blue1Brown' },
      { id: '8hly31xKli0', title: `${query} full tutorial`, channel: 'Traversy Media' },
    ];
    return fallbackVideos.map((item) => ({
      id: item.id,
      title: item.title,
      source: item.channel,
      url: `https://www.youtube.com/watch?v=${item.id}`,
      embedUrl: `https://www.youtube.com/embed/${item.id}`,
      description: 'Fallback sample result. Set YOUTUBE_API_KEY for query-accurate video search.',
    }));
  }

  const endpoint = new URL('https://www.googleapis.com/youtube/v3/search');
  endpoint.searchParams.set('part', 'snippet');
  endpoint.searchParams.set('type', 'video');
  endpoint.searchParams.set('maxResults', '6');
  endpoint.searchParams.set('q', query);
  endpoint.searchParams.set('key', apiKey);

  const response = await fetch(endpoint.toString());
  if (!response.ok) {
    throw new Error(`YouTube API failed (${response.status})`);
  }
  const payload = await response.json();

  return (payload.items || []).map((item) => {
    const id = item?.id?.videoId;
    return {
      id,
      title: item?.snippet?.title || 'Untitled video',
      source: item?.snippet?.channelTitle || 'YouTube',
      url: `https://www.youtube.com/watch?v=${id}`,
      embedUrl: `https://www.youtube.com/embed/${id}`,
      description: item?.snippet?.description || '',
    };
  }).filter((item) => item.id);
}

async function fetchArxivPapers(query) {
  const endpoint = new URL('https://export.arxiv.org/api/query');
  endpoint.searchParams.set('search_query', `all:${query}`);
  endpoint.searchParams.set('start', '0');
  endpoint.searchParams.set('max_results', '6');

  const response = await fetch(endpoint.toString());
  if (!response.ok) {
    throw new Error(`arXiv API failed (${response.status})`);
  }

  const xml = await response.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];

  return entries.map((entry) => {
    const idMatch = entry.match(/<id>([\s\S]*?)<\/id>/);
    const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
    const summaryMatch = entry.match(/<summary>([\s\S]*?)<\/summary>/);
    const publishedMatch = entry.match(/<published>([\s\S]*?)<\/published>/);
    const authorMatches = [...entry.matchAll(/<name>([\s\S]*?)<\/name>/g)];
    const pdfLinkMatch = entry.match(/<link[^>]+title="pdf"[^>]+href="([^"]+)"[^>]*\/?>/);

    const canonicalId = decodeXmlEntities(stripXml(idMatch?.[1] || ''));
    const pdfUrl = decodeXmlEntities(pdfLinkMatch?.[1] || (canonicalId ? `${canonicalId}.pdf` : ''));
    const authors = authorMatches.map((match) => decodeXmlEntities(stripXml(match[1])));

    return {
      id: canonicalId.split('/').pop() || canonicalId,
      title: decodeXmlEntities(stripXml(titleMatch?.[1] || 'Untitled paper')),
      source: authors.slice(0, 3).join(', ') || 'arXiv',
      url: canonicalId,
      readUrl: pdfUrl,
      summary: decodeXmlEntities(stripXml(summaryMatch?.[1] || '')),
      publishedAt: decodeXmlEntities(stripXml(publishedMatch?.[1] || '')),
    };
  }).filter((paper) => paper.id && paper.readUrl);
}

async function fetchOpenLibraryBooks(query) {
  const endpoint = new URL('https://openlibrary.org/search.json');
  endpoint.searchParams.set('q', query);
  endpoint.searchParams.set('limit', '8');

  const response = await fetch(endpoint.toString());
  if (!response.ok) {
    throw new Error(`OpenLibrary API failed (${response.status})`);
  }
  const payload = await response.json();

  return (payload.docs || []).slice(0, 6).map((item) => {
    const workKey = item.key || '';
    return {
      id: workKey || item.cover_edition_key || item.edition_key?.[0] || item.title,
      title: item.title || 'Untitled book',
      source: (item.author_name || []).slice(0, 2).join(', ') || 'Open Library',
      url: `https://openlibrary.org${workKey}`,
      readUrl: item.ia?.[0] ? `https://archive.org/details/${item.ia[0]}` : null,
      summary: item.first_sentence?.[0] || '',
      publishedAt: item.first_publish_year ? String(item.first_publish_year) : '',
    };
  });
}

async function storeSearchEvent(pool, userId, query, counts) {
  if (!pool) {
    return;
  }
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS learning_resource_searches (
        id BIGSERIAL PRIMARY KEY,
        user_id INTEGER,
        query TEXT NOT NULL,
        videos_count INTEGER NOT NULL DEFAULT 0,
        papers_count INTEGER NOT NULL DEFAULT 0,
        books_count INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(
      `
      INSERT INTO learning_resource_searches (user_id, query, videos_count, papers_count, books_count)
      VALUES ($1, $2, $3, $4, $5)
      `,
      [userId, query, counts.videos, counts.papers, counts.books]
    );
  } catch (error) {
    console.warn('Unable to persist resource search analytics', error?.message || error);
  }
}

router.get('/search', async (req, res) => {
  const query = String(req.query.query || '').trim();
  const userId = parseUserId(req.query.userId);
  const pool = req.app.locals.db;

  if (!query) {
    return res.status(400).json({ message: 'Query is required' });
  }

  try {
    const [videosSettled, papersSettled, booksSettled] = await Promise.allSettled([
      fetchYouTubeVideos(query),
      fetchArxivPapers(query),
      fetchOpenLibraryBooks(query),
    ]);

    const videos = videosSettled.status === 'fulfilled' ? videosSettled.value : [];
    const papers = papersSettled.status === 'fulfilled' ? papersSettled.value : [];
    const books = booksSettled.status === 'fulfilled' ? booksSettled.value : [];

    await storeSearchEvent(pool, userId, query, {
      videos: videos.length,
      papers: papers.length,
      books: books.length,
    });

    res.json({
      query,
      userId,
      videos,
      papers,
      books,
      sources: {
        youtube: videosSettled.status === 'fulfilled',
        arxiv: papersSettled.status === 'fulfilled',
        openLibrary: booksSettled.status === 'fulfilled',
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch learning resources' });
  }
});

router.get('/paper', async (req, res) => {
  const rawUrl = String(req.query.url || '').trim();
  if (!rawUrl) {
    return res.status(400).json({ message: 'url query param is required' });
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return res.status(400).json({ message: 'Invalid URL' });
  }

  const allowedHosts = new Set(['arxiv.org', 'export.arxiv.org']);
  if (!allowedHosts.has(parsed.hostname)) {
    return res.status(400).json({ message: 'Only arXiv URLs are allowed' });
  }

  try {
    const upstream = await fetch(parsed.toString(), {
      headers: {
        'User-Agent': 'learning-platform/1.0',
        Accept: 'application/pdf,*/*',
      },
    });

    if (!upstream.ok) {
      return res.status(502).json({ message: `Failed to load paper (${upstream.status})` });
    }

    const buffer = Buffer.from(await upstream.arrayBuffer());
    const contentType = upstream.headers.get('content-type') || 'application/pdf';
    res.setHeader('Content-Type', contentType.includes('pdf') ? contentType : 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="paper.pdf"');
    return res.status(200).send(buffer);
  } catch {
    return res.status(500).json({ message: 'Failed to proxy paper content' });
  }
});

module.exports = router;
