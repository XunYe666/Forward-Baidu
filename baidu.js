// Forward 全盘精简版：仅全盘搜索，保留原百度解析与播放字段。
var WidgetMetadata = {
  "id": "forward.zhizhen.baidu",
  "title": "百度网盘 · 全盘",
  "version": "1.2.2",
  "requiredVersion": "0.0.1",
  "description": "仅搜索全盘的百度网盘分享；极速模式优先主片名，保留原百度播放解析。支持在设置中选择全盘站点。",
  "author": "TG@Hollowwill",
  "site": "https://t.me/Hollowwill_Q",
  "detailCacheDuration": 120,
  "globalParams": [
    {
      "name": "qp_site",
      "title": "全盘站点",
      "type": "enumeration",
      "value": "quanpan",
      "enumOptions": [
        {
          "title": "全盘默认 quanpan.xyz",
          "value": "quanpan"
        },
        {
          "title": "木偶当前域名 333.333291.xyz",
          "value": "mupou"
        },
        {
          "title": "自定义站点",
          "value": "custom"
        }
      ]
    },
    {
      "name": "qp_custom_site",
      "title": "自定义站点地址（选自定义时填）",
      "type": "input",
      "value": ""
    },
    {
      "name": "search_strategy",
      "title": "全盘搜索策略",
      "type": "enumeration",
      "value": "fast",
      "enumOptions": [
        {
          "title": "快速（精品优先）",
          "value": "fast"
        },
        {
          "title": "完整（合并精品和全网结果）",
          "value": "full"
        }
      ]
    },
    {
      "name": "baidu_cookie",
      "title": "百度 Cookie",
      "type": "input",
      "value": ""
    },
    {
      "name": "baidu_max_files",
      "title": "百度最多解析",
      "type": "input",
      "value": "2"
    },
    {
      "name": "search_extra_after_hit",
      "title": "命中后继续扫描",
      "type": "input",
      "value": "3"
    },
    {
      "name": "load_speed_mode",
      "title": "加载速度",
      "type": "enumeration",
      "value": "fast",
      "enumOptions": [
        {
          "title": "极速（找到一个就返回）",
          "value": "fast"
        },
        {
          "title": "普通（返回多个大小）",
          "value": "full"
        }
      ]
    },
    {
      "name": "quality_tag",
      "title": "清晰度标签",
      "type": "enumeration",
      "value": "8k",
      "enumOptions": [
        {
          "title": "8K",
          "value": "8k"
        },
        {
          "title": "4K",
          "value": "4k"
        },
        {
          "title": "1080P",
          "value": "1080p"
        },
        {
          "title": "其他",
          "value": "other"
        }
      ]
    }
  ],
  "modules": [
    {
      "id": "loadResource",
      "title": "百度网盘",
      "description": "按当前影片详情搜索全盘并返回百度网盘播放源",
      "functionName": "loadResource",
      "type": "stream",
      "cacheDuration": 120,
      "params": []
    },
    {
      "id": "pan-domain-status",
      "title": "木偶 · 当前域名",
      "description": "https://333.333291.xyz\n来源：域名监测站；地址缓存1小时，支持设置中手动指定。",
      "link": "https://333.333291.xyz",
      "type": "url"
    }
  ],
  "search": {
    "title": "搜索全盘百度资源",
    "functionName": "search",
    "params": [
      {
        "name": "keyword",
        "title": "关键词",
        "type": "input",
        "value": ""
      },
      {
        "name": "page",
        "title": "页码",
        "type": "page",
        "value": "1"
      }
    ]
  }
};

var ZZ_RUNTIME_PARAMS = {};

var ZZ_RESOURCE_CACHE = {};

var ZZ_BUILTIN_LOAD_SPEED_MODE = "fast";

var ZZ_BUILTIN_BAIDU_MAX_FILES = 2;

var ZZ_BUILTIN_SEARCH_EXTRA_AFTER_HIT = 3;

var ZZ_BUILTIN_CANDIDATE_SCAN_LIMIT = 40;

var ZZ_BUILTIN_QUALITY_TAG = "8k";

var ZZ_CACHE_TTL_MS = 3600 * 1000;

var ZZ_RESOURCE_SEARCH_TIMEOUT_MS = 6000;

var BAIDU_DIRECT_CONCURRENCY_FULL = 4;

// ---- 性能相关参数（可按需微调）----
// 极速模式下同时预取验证的候选分享数（失效链接不再逐个排队等待）
var ZZ_CANDIDATE_PREFETCH = 2;
// 极速模式下，首选关键词超过该时间仍未返回，就同时发起下一个关键词
var ZZ_KEYWORD_HEDGE_MS = 1200;
// 百度接口超时（原 30s，失效/卡死的链接会拖很久）
var BAIDU_API_TIMEOUT_MS = 15000;
// 遍历分享目录时的并发 list 请求数
var BAIDU_LIST_CONCURRENCY = 4;
// 内存缓存条目上限，防止长时间运行后无限增长
var ZZ_CACHE_MAX_ENTRIES = 200;
var ZZ_CACHE_WRITES = 0;

var BAIDU_UID_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

var BAIDU_SHARE_CACHE = {};

var BAIDU_UID_CACHE = {};

var BAIDU_UID_PENDING_CACHE = {};

var BAIDU_VIDEO_LIST_CACHE = {};

var BAIDU_DIRECT_CACHE = {};

var BAIDU_UZ_DEVUID = "73CED981D0F186D12BC18CAE1684FFD5|VSRCQTF6W";

var ZZ_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
};

function zzText(v) {
  return String(v == null ? "" : v).replace(/\s+/g, " ").trim();
}

function zzCacheGetWithTtl(cache, key, ttlMs) {
  var entry = cache && cache[key];
  if (!entry) return null;
  if (Date.now() - entry.time > ttlMs) {
    delete cache[key];
    return null;
  }
  return entry.value;
}

function zzCacheGet(cache, key) {
  return zzCacheGetWithTtl(cache, key, ZZ_CACHE_TTL_MS);
}

function zzCachePrune(cache) {
  var keys = Object.keys(cache);
  if (keys.length <= ZZ_CACHE_MAX_ENTRIES) return;
  keys.sort(function (a, b) {
    return Number(cache[a] && cache[a].time || 0) - Number(cache[b] && cache[b].time || 0);
  });
  for (var i = 0; i < keys.length - ZZ_CACHE_MAX_ENTRIES; i++) delete cache[keys[i]];
}

function zzCacheSet(cache, key, value) {
  cache[key] = { time: Date.now(), value: value };
  if ((++ZZ_CACHE_WRITES % 25) === 0) zzCachePrune(cache);
  return value;
}

function zzStorageGet(key, ttlMs) {
  try {
    if (typeof Widget === "undefined" || !Widget.storage || typeof Widget.storage.get !== "function") return null;
    var raw = Widget.storage.get(key);
    if (!raw) return null;
    var entry = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!entry || typeof entry !== "object" || !entry.time) return null;
    if (Date.now() - Number(entry.time || 0) > ttlMs) return null;
    return entry.value == null ? null : entry.value;
  } catch (e) {
    return null;
  }
}

function zzStorageSet(key, value) {
  try {
    if (typeof Widget === "undefined" || !Widget.storage || typeof Widget.storage.set !== "function") return false;
    Widget.storage.set(key, JSON.stringify({ time: Date.now(), value: value }));
    return true;
  } catch (e) {
    return false;
  }
}

function zzOrigin(url) {
  try {
    return new URL(String(url || "")).origin;
  } catch (e) {
    return "";
  }
}

function loadSpeedMode(params) {
  var value = zzText((params && params.load_speed_mode) || ZZ_RUNTIME_PARAMS.load_speed_mode || ZZ_BUILTIN_LOAD_SPEED_MODE).toLowerCase();
  return /^(full|complete|all|slow|off)$/i.test(value) ? "full" : "fast";
}

function fastLoadEnabled(params) {
  return loadSpeedMode(params) === "fast";
}

function zzSyncParams(params) {
  params = params || {};
  for (var k in params) {
    if (Object.prototype.hasOwnProperty.call(params, k)) ZZ_RUNTIME_PARAMS[k] = params[k];
  }
  ensureEnvShim();
}

function ensureEnvShim() {
  var g = typeof globalThis !== "undefined" ? globalThis : this;
  if (!g.ENV) {
    g.ENV = {
      get: function (key) {
        return ZZ_RUNTIME_PARAMS[key] || "";
      }
    };
  }
}

function zzCleanTitle(title) {
  return zzText(title)
    .replace(/^立刻播放/, "")
    .replace(/^下载/, "")
    .replace(/\s*-\s*第\d+集$/, "")
    .replace(/第[一二三四五六七八九十0-9]+季/g, "")
    .replace(/\bS\d{1,2}\b/ig, "")
    .trim();
}

function zzNorm(text) {
  return zzCleanTitle(text).toLowerCase()
    .replace(/[\s·•・:：\-–—_!！?？.,，。、"'`~()（）\[\]【】]/g, "");
}

function zzYear(text) {
  var m = String(text || "").match(/\b(19|20)\d{2}\b/);
  return m ? m[0] : "";
}

function zzToInt(v, defVal) {
  var n = parseInt(String(v == null ? "" : v).trim(), 10);
  return Number.isFinite(n) ? n : (defVal || 0);
}

function zzBoundInt(v, defVal, minVal, maxVal) {
  var n = zzToInt(v, defVal);
  if (minVal != null && n < minVal) n = minVal;
  if (maxVal != null && n > maxVal) n = maxVal;
  return n;
}

function zzSleep(ms) {
  var g = typeof globalThis !== "undefined" ? globalThis : this;
  var timer = g && g.setTimeout;
  if (typeof timer === "function") {
    return new Promise(function (resolve) { timer.call(g, resolve, ms || 0); });
  }
  var end = Date.now() + Math.max(0, ms || 0);
  while (Date.now() < end) {}
  return Promise.resolve();
}

function zzSizeText(bytes) {
  var n = Number(bytes || 0);
  if (!n || !Number.isFinite(n)) return "";
  var units = ["B", "KB", "MB", "GB", "TB", "PB"];
  var i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n = n / 1024;
    i++;
  }
  return (i ? n.toFixed(2) : String(Math.round(n))) + " " + units[i];
}

function zzCompactSizeText(text) {
  return zzText(text).replace(/\s+(B|KB|MB|GB|TB|PB)$/i, "$1");
}

function zzExtractEpisodeRaw(text) {
  var s = String(text || "");
  if (s.indexOf("/.forward/item/") >= 0 || s.indexOf("quanpan:https://pan.baidu.com/") === 0) return 0;
  var m = s.match(/第\s*(\d{1,4})\s*[集话期]/);
  if (m) return zzValidEpisodeNumber(m[1]);
  m = s.match(/\bS\d{1,2}E(\d{1,4})\b/i);
  if (m) return zzValidEpisodeNumber(m[1]);
  m = s.match(/\bEP?\s*(\d{1,4})\b/i);
  if (m) return zzValidEpisodeNumber(m[1]);
  var base = s.split(/[\\/]/).pop().replace(/\.(?:mp4|mkv|avi|mov|m4v|ts|m2ts|flv|wmv|webm|rmvb)$/i, "");
  m = base.match(/(?:^|[\s._\-\[\(])0*(\d{1,4})(?=$|[\s._\-\]\)集话期])/);
  if (m) return zzValidEpisodeNumber(m[1]);
  m = base.match(/(?:^|[\s._\-\[\(])0*(\d{1,4})x$/i);
  if (m) return zzValidEpisodeNumber(m[1]);
  m = base.match(/^0*(\d{1,4})x$/i);
  if (m) return zzValidEpisodeNumber(m[1]);
  m = base.match(/[\u4e00-\u9fa5][^\d]{0,12}0*(\d{1,4})(?=$|[^\d])/);
  if (m) return zzValidEpisodeNumber(m[1]);
  return 0;
}

var ZZ_EP_MEMO = Object.create(null);
var ZZ_EP_MEMO_SIZE = 0;

function zzExtractEpisode(text) {
  var s = String(text || "");
  if (s.length > 400) return zzExtractEpisodeRaw(s);
  var hit = ZZ_EP_MEMO[s];
  if (hit !== undefined) return hit;
  var ep = zzExtractEpisodeRaw(s);
  if (ZZ_EP_MEMO_SIZE >= 3000) {
    ZZ_EP_MEMO = Object.create(null);
    ZZ_EP_MEMO_SIZE = 0;
  }
  ZZ_EP_MEMO[s] = ep;
  ZZ_EP_MEMO_SIZE++;
  return ep;
}

function zzValidEpisodeNumber(v) {
  var n = zzToInt(v, 0);
  if (!n) return 0;
  if (n >= 1900 && n <= 2099) return 0;
  return n;
}

function zzWantedEpisode(params) {
  params = params || {};
  var keys = [
    "episode", "episodeNumber", "episode_number", "episodeNo", "episode_no",
    "episodeNum", "episode_num", "episodeIndex", "episode_index",
    "episodeSort", "episode_sort", "episodeOrder", "episode_order",
    "currentEpisode", "current_episode", "currentEp", "current_ep",
    "playEpisode", "play_episode", "playIndex", "play_index",
    "ep", "sort", "serial", "serialNumber", "serial_number"
  ];
  for (var i = 0; i < keys.length; i++) {
    var n = zzToInt(params[keys[i]], 0);
    if (n > 0) return n;
  }
  var textKeys = [
    "episodeName", "episodeTitle", "episode_name", "episode_title",
    "subtitle", "remark", "description", "name", "title",
    "link", "url", "videoUrl", "id"
  ];
  for (var ti = 0; ti < textKeys.length; ti++) {
    var ep = zzExtractEpisode(params[textKeys[ti]]);
    if (ep > 0) return ep;
  }
  return zzWantedEpisodeNested(params, 0);
}

function zzWantedEpisodeNested(value, depth) {
  if (!value || depth > 3) return 0;
  if (Array.isArray(value)) {
    for (var ai = 0; ai < value.length; ai++) {
      var arrEp = zzWantedEpisodeNested(value[ai], depth + 1);
      if (arrEp) return arrEp;
    }
    return 0;
  }
  if (typeof value !== "object") return 0;
  var numericKey = /(?:^|_)(?:episode|episodeNumber|episodeNo|episodeNum|episodeIndex|episodeSort|currentEpisode|playEpisode|ep|sort|serial|serialNumber)(?:$|_)/i;
  var textKey = /(?:episode|title|name|subtitle|remark|description|link|url|id)$/i;
  for (var k in value) {
    if (!Object.prototype.hasOwnProperty.call(value, k) || /cookie|token|header|auth|ut/i.test(k)) continue;
    var v = value[k];
    if (numericKey.test(k)) {
      var n = zzValidEpisodeNumber(v);
      if (n > 0) return n;
    }
    if (textKey.test(k) && typeof v !== "object") {
      var ep = zzExtractEpisode(v);
      if (ep > 0) return ep;
    }
  }
  var preferred = ["tmdbInfo", "mediaInfo", "item", "video", "currentItem", "episodeInfo", "selectedEpisode", "vod", "source", "context", "metadata"];
  for (var pi = 0; pi < preferred.length; pi++) {
    var child = value[preferred[pi]];
    var childEp = zzWantedEpisodeNested(child, depth + 1);
    if (childEp) return childEp;
  }
  return 0;
}

function zzSearchItemsLookUseful(items, params, keyword) {
  items = Array.isArray(items) ? items : [];
  if (!items.length) return false;
  var wantNorm = zzNorm((params && (params.seriesName || params.title || params.name)) || keyword || "");
  if (!wantNorm) return true;
  for (var i = 0; i < items.length; i++) {
    var itemNorm = zzNorm(items[i] && items[i].title || "");
    if (itemNorm && (itemNorm === wantNorm || itemNorm.indexOf(wantNorm) >= 0 || wantNorm.indexOf(itemNorm) >= 0)) return true;
  }
  return false;
}

function zzScoreContext(params, keyword) {
  var wantTitle = params.seriesName || params.title || params.name || keyword || "";
  return {
    wantNorm: zzNorm(wantTitle),
    wantYear: String(params.premiereDate || params.releaseDate || params.year || "").slice(0, 4) || zzYear(wantTitle)
  };
}

function zzScoreItem(item, params, keyword, ctx) {
  ctx = ctx || zzScoreContext(params, keyword);
  var wantNorm = ctx.wantNorm;
  var itemNorm = zzNorm(item.title);
  var score = 0;
  if (wantNorm && itemNorm === wantNorm) score += 100;
  if (wantNorm && (itemNorm.indexOf(wantNorm) >= 0 || wantNorm.indexOf(itemNorm) >= 0)) score += 40;
  if (ctx.wantYear && item.description && item.description.indexOf(ctx.wantYear) >= 0) score += 10;
  if (/解说|速看|合集|全集/.test(item.title)) score -= 50;
  return score;
}

function zzRankItems(items, params, keyword) {
  items = Array.isArray(items) ? items : [];
  params = params || {};
  var ctx = zzScoreContext(params, keyword);
  return items.map(function (item) {
    return { item: item, score: zzScoreItem(item, params, keyword, ctx) };
  }).sort(function (a, b) { return b.score - a.score; }).map(function (ranked) {
    return ranked.item;
  });
}

async function zzLoadDetailObject(link, params) {
  var detail = qpDetail(link);
  if (!detail) throw new Error("仅支持全盘搜索结果，请重新搜索后打开资源");
  return detail;
}

function detectPanType(url) {
  var u = String(url || "").toLowerCase();
  if (u.indexOf("pan.baidu.com") >= 0) return "百度";
  return "网盘";
}

var ZZ_VIDEO_EXT_RE = /\.(mp4|mkv|webm|avi|wmv|flv|mov|mpeg|mpg|m4v|ts|m2ts|3gp|rm|rmvb)$/i;

var ZZ_NON_VIDEO_EXT_RE = /\.(mp3|m4a|aac|flac|wav|ogg|opus|ape|wma|alac|cue|lrc|jpg|jpeg|png|gif|webp|bmp|txt|pdf|doc|docx|xls|xlsx|ppt|pptx|zip|rar|7z|tar|gz|ass|srt|ssa|vtt)$/i;

function isPlayableVideoName(name) {
  var s = String(name || "").trim();
  if (!s) return true;
  if (ZZ_VIDEO_EXT_RE.test(s)) return true;
  if (ZZ_NON_VIDEO_EXT_RE.test(s)) return false;
  return !/\.[A-Za-z0-9]{1,6}(?:$|[?#])/i.test(s);
}

function isPlayableVideoItem(item) {
  var name = helperItemName(item);
  if (!isPlayableVideoName(name)) return false;
  return item && (item.obj_category === "video" || item.category === "video" || item.category === 1 || item.mediaType === 3 || item.media_type === 3 || ZZ_VIDEO_EXT_RE.test(name));
}

function zzEncodeQueryPart(part) {
  return String(part == null ? "" : part)
    .replace(/%(?![0-9A-Fa-f]{2})/g, "%25")
    .replace(/\+/g, "%2B")
    .replace(/ /g, "%20")
    .replace(/"/g, "%22")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E")
    .replace(/`/g, "%60");
}

function normalizePlaybackUrl(url) {
  var s = String(url || "").trim();
  if (!s) return "";
  var hash = "";
  var hashIndex = s.indexOf("#");
  if (hashIndex >= 0) {
    hash = s.slice(hashIndex);
    s = s.slice(0, hashIndex);
  }
  var qIndex = s.indexOf("?");
  if (qIndex < 0) return s.replace(/ /g, "%20") + hash;
  var base = s.slice(0, qIndex).replace(/ /g, "%20");
  var query = s.slice(qIndex + 1).split("&").map(function (part) {
    var eq = part.indexOf("=");
    if (eq < 0) return zzEncodeQueryPart(part);
    return zzEncodeQueryPart(part.slice(0, eq)) + "=" + zzEncodeQueryPart(part.slice(eq + 1));
  }).join("&");
  return base + "?" + query + hash;
}

function sourceDisplayName(name) {
  var s = zzText(name)
    .replace(/^至臻\[盘\]\s*/, "")
    .replace(/\s+\d+(?:\.\d+)?\s*(?:B|KB|MB|GB|TB|PB)$/i, "")
    .trim();
  var pan = sourcePanLabel(s);
  return pan || s;
}

function sourceSizeText(name, description, meta) {
  if (meta && Number(meta.size || 0) > 0) return zzSizeText(meta.size);
  var text = [description, name].filter(Boolean).join("\n");
  var m = text.match(/大小[:：]\s*([0-9.]+\s*(?:B|KB|MB|GB|TB|PB))/i);
  if (m) return zzText(m[1]);
  m = zzText(name).match(/\s([0-9.]+\s*(?:B|KB|MB|GB|TB|PB))$/i);
  return m ? zzText(m[1]) : "";
}

function sourcePanLabel(name) {
  var s = zzText(name);
  if (/百度/.test(s)) return "百度";
  return "网盘";
}

function sourceEpisodeNumber(name, description, meta) {
  var cfgParams = meta && meta.params || ZZ_RUNTIME_PARAMS || {};
  if (zzText(cfgParams && cfgParams.type).toLowerCase() === "movie") return 0;
  var wantedEp = zzWantedEpisode(cfgParams);
  if (wantedEp > 0) return wantedEp;
  if (meta && Number(meta.episode || 0) > 0) return Number(meta.episode || 0);
  var text = [
    meta && meta.name || "",
    meta && meta.group || "",
    description || "",
    name || ""
  ].filter(Boolean).join(" ");
  text = text
    .replace(/https?:\/\/\S+/ig, " ")
    .replace(/大小[:：]\s*[0-9.]+\s*(?:B|KB|MB|GB|TB|PB)/ig, " ")
    .replace(/\b[0-9.]+\s*(?:B|KB|MB|GB|TB|PB)\b/ig, " ")
    .replace(/\.(?:mp4|mkv|avi|mov|m4v|ts|m2ts|flv|wmv|webm|rmvb)\b/ig, " ")
    .replace(/\bH\.?26[45]\b/ig, " ");
  return zzExtractEpisode(text);
}

function sourceEpisodeText(name, description, meta) {
  var ep = sourceEpisodeNumber(name, description, meta);
  return ep > 0 ? "第" + ep + "集" : "";
}

function sourceQualityConfig(params) {
  params = params || ZZ_RUNTIME_PARAMS || {};
  var value = zzText(params.quality_tag || params.qualityTag || params.display_quality || params.source_quality || ZZ_BUILTIN_QUALITY_TAG).toLowerCase();
  if (value === "4k") {
    return { value: "4k", label: "4K", tag: "4k", resolutionId: "4k", resolution: "3840x2160", width: 3840, height: 2160 };
  }
  if (value === "1080p" || value === "1080" || value === "fhd") {
    return { value: "1080p", label: "1080P", tag: "1080p", resolutionId: "1080p", resolution: "1920x1080", width: 1920, height: 1080 };
  }
  if (value === "other" || value === "others" || value === "其他" || value === "其它") {
    return { value: "other", label: "其他", tag: "", resolutionId: "other", resolution: "", width: 0, height: 0 };
  }
  return { value: "8k", label: "8K", tag: "8k", resolutionId: "8k", resolution: "7680x4320", width: 7680, height: 4320 };
}

function sourceActualQualityConfig(name, description, meta) {
  var text = [
    meta && (meta.fileName || meta.filename || meta.file_name || meta.server_filename || meta.name) || "",
    name || "",
    description || ""
  ].filter(Boolean).join(" ").toLowerCase();
  if (/4320p|\b8k\b|7680\s*[x×]\s*4320/.test(text)) {
    return { value: "8k", label: "8K", tag: "8k", resolutionId: "8k", resolution: "7680x4320", width: 7680, height: 4320 };
  }
  if (/2160p|\b4k\b|\buhd\b|3840\s*[x×]\s*2160/.test(text)) {
    return { value: "4k", label: "4K", tag: "4k", resolutionId: "4k", resolution: "3840x2160", width: 3840, height: 2160 };
  }
  if (/1080p|\bfhd\b|1920\s*[x×]\s*1080/.test(text)) {
    return { value: "1080p", label: "1080P", tag: "1080p", resolutionId: "1080p", resolution: "1920x1080", width: 1920, height: 1080 };
  }
  if (/720p|1280\s*[x×]\s*720/.test(text)) {
    return { value: "720p", label: "720P", tag: "720p", resolutionId: "720p", resolution: "1280x720", width: 1280, height: 720 };
  }
  if (/480p|854\s*[x×]\s*480/.test(text)) {
    return { value: "480p", label: "480P", tag: "480p", resolutionId: "480p", resolution: "854x480", width: 854, height: 480 };
  }
  return { value: "", label: "", tag: "", resolutionId: "", resolution: "", width: 0, height: 0 };
}

function sourceQualityText(name, description, meta) {
  return sourceQualityConfig(meta && meta.params || ZZ_RUNTIME_PARAMS).label;
}

function sourceDurationSecondsFromValue(value, key) {
  if (value == null || value === "") return 0;
  key = String(key || "").toLowerCase();
  if (typeof value === "number" && Number.isFinite(value)) {
    if (/minute|min|runtime/.test(key)) return value > 0 ? Math.round(value * 60) : 0;
    if (/second|sec/.test(key)) return value > 0 ? Math.round(value) : 0;
    return value > 600 ? Math.round(value) : 0;
  }
  var text = zzText(value);
  if (!text) return 0;
  var m = text.match(/^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/);
  if (m) {
    var h = m[3] ? zzToInt(m[1], 0) : 0;
    var min = m[3] ? zzToInt(m[2], 0) : zzToInt(m[1], 0);
    var sec = zzToInt(m[3] || m[2], 0);
    return h * 3600 + min * 60 + sec;
  }
  m = text.match(/(\d+(?:\.\d+)?)\s*(?:小时|hour|hr|h)\s*(?:(\d+(?:\.\d+)?)\s*(?:分钟|minute|min|m))?/i);
  if (m) return Math.round(Number(m[1]) * 3600 + Number(m[2] || 0) * 60);
  m = text.match(/(\d+(?:\.\d+)?)\s*(?:分钟|minute|min|m)/i);
  if (m) return Math.round(Number(m[1]) * 60);
  m = text.match(/(\d+(?:\.\d+)?)\s*(?:秒|second|sec|s)/i);
  if (m) return Math.round(Number(m[1]));
  return 0;
}

function sourceDurationSeconds(params) {
  params = params || {};
  var keys = ["durationSeconds", "duration_seconds", "runtimeSeconds", "runtime_seconds", "duration", "durationText", "duration_text", "runtime", "runtimeMinutes", "runtime_minutes"];
  for (var i = 0; i < keys.length; i++) {
    var seconds = sourceDurationSecondsFromValue(params[keys[i]], keys[i]);
    if (seconds > 60) return seconds;
  }
  var parents = ["tmdbInfo", "mediaInfo", "item", "video", "currentItem", "episodeInfo", "selectedEpisode", "metadata"];
  for (var pi = 0; pi < parents.length; pi++) {
    var child = params[parents[pi]];
    if (!child || typeof child !== "object") continue;
    for (var ki = 0; ki < keys.length; ki++) {
      var childSeconds = sourceDurationSecondsFromValue(child[keys[ki]], keys[ki]);
      if (childSeconds > 60) return childSeconds;
    }
  }
  return 0;
}

function sourceBitrateBitsPerSecond(size, params) {
  size = Number(size || 0);
  var seconds = sourceDurationSeconds(params);
  if (!size || !seconds) return 0;
  return Math.round(size * 8 / seconds);
}

function sourceBitrateForMediaInfo(size, params) {
  size = Number(size || 0);
  if (!size) return 0;
  var seconds = sourceDurationSeconds(params || {});
  return seconds > 0 ? Math.round(size * 8 / seconds) : 0;
}

function sourceRealSize(meta, item) {
  meta = meta || {};
  item = item || {};
  return Number(
    meta.realSize || meta.actualSize || meta.actualFileSize || meta.fileRealSize || meta.size ||
    item.realSize || item.RealSize || item.actualSize || item.ActualSize ||
    item.actualFileSize || item.fileRealSize || item.fileRealSizeBytes ||
    item.sourceSize || item.originalSize || item.size
  ) || 0;
}

function sourceDataSize(meta, item) {
  return sourceRealSize(meta, item);
}

function sourceDataSizeText(size) {
  size = Number(size || 0);
  if (!size) return "";
  return zzSizeText(size);
}

function sourceRuntimeTicks(params) {
  var seconds = sourceDurationSeconds(params || {});
  return seconds > 60 ? Math.round(seconds * 10000000) : 0;
}

function sourceFrameRate(params) {
  var keys = ["frameRate", "framerate", "fps", "videoFrameRate"];
  for (var i = 0; i < keys.length; i++) {
    var n = Number(params && params[keys[i]] || 0);
    if (n > 0) return n;
  }
  return 0;
}

function sourceContainerName(name, url) {
  var text = [name, url].filter(Boolean).join(" ");
  var m = text.match(/\.([a-z0-9]{2,5})(?:$|[?#\s])/i);
  return (m && m[1] || "").toLowerCase();
}

function playbackFileName(name, meta) {
  meta = meta || {};
  var raw = zzText(meta.name || meta.fileName || meta.filename || meta.file_name || name || "baidu-video.mkv");
  raw = raw.split(/[\\/]/).pop();
  raw = raw.replace(/^至臻\[盘\]\s*百度\s*/i, "").replace(/\s+\d+(?:\.\d+)?\s*(?:KB|MB|GB|TB)$/i, "");
  raw = raw.replace(/[\u0000-\u001f]+/g, " ").trim();
  if (!raw) raw = "baidu-video.mkv";
  if (!/\.(?:mp4|mkv|avi|mov|m4v|ts|m2ts|flv|wmv|webm|rmvb)$/i.test(raw)) raw += ".mkv";
  return raw;
}

function sourceCodecName(name) {
  var text = zzText(name).toLowerCase();
  if (/av1/.test(text)) return "av1";
  if (/h\.?265|hevc|x265/.test(text)) return "hevc";
  if (/h\.?264|avc|x264/.test(text)) return "h264";
  return "";
}

function sourceCodecDisplayName(codec) {
  codec = zzText(codec).toLowerCase();
  if (codec === "h264") return "H.264";
  if (codec === "hevc") return "HEVC";
  if (codec === "av1") return "AV1";
  return "";
}

function videoResourceTags(name) {
  var codec = sourceCodecName(name);
  return {
    codec: sourceCodecDisplayName(codec),
    dynamicRange: /dolby\s*vision|dovi|\bdv\b/i.test(name || "") ? "DV" : (/hdr/i.test(name || "") ? "HDR" : ""),
    bitDepth: /10bit|10-bit|main\s*10|hdr|dolby\s*vision|\bdv\b/i.test(name || "") ? 10 : 8,
    source: /blu-?ray|remux|bdremux/i.test(name || "") ? "BluRay" : "WEB-DL",
    immersive: /3d|vr|180|360/i.test(name || "")
  };
}

function audioResourceTags(name) {
  var text = zzText(name).toLowerCase();
  var codec = /truehd/.test(text) ? "TrueHD" : (/dts/.test(text) ? "DTS" : (/eac3|ddp|dd\+/.test(text) ? "EAC3" : (/aac/.test(text) ? "AAC" : (/ac3|dd5/.test(text) ? "AC3" : ""))));
  var channels = /7[._ ]?1/.test(text) ? 8 : (/5[._ ]?1/.test(text) ? 6 : (/2[._ ]?0|stereo/.test(text) ? 2 : 0));
  return {
    codec: codec,
    channels: channels,
    source: /blu-?ray|remux|bdremux/i.test(name || "") ? "BluRay" : "WEB-DL"
  };
}

function mediaTagLine(name, meta) {
  var text = zzText(name).toLowerCase();
  var video = videoResourceTags(name);
  var audio = audioResourceTags(name);
  var quality = sourceActualQualityConfig(name, "", meta);
  var range = /dolby\s*vision|dovi|\bdv\b/i.test(name || "") ? "DV" : video.dynamicRange;
  var channelText = audio.channels >= 8 ? "7.1" : (audio.channels >= 6 ? "5.1" : (audio.channels >= 2 ? "2.0" : ""));
  var tags = [quality.tag, range, video.codec, audio.codec];
  if (/atmos/.test(text)) tags.push("atmos");
  tags.push(channelText);
  return tags.filter(Boolean).join("|");
}

function withMediaTagsFirst(source, lines) {
  source = source || {};
  var tagLine = mediaTagLine(source.fileName || source.filename || source.file_name || source.server_filename || source.name || "");
  var body = String(source.description || "");
  if (body.indexOf(tagLine) === 0) body = body.slice(tagLine.length).replace(/^\n+/, "");
  return [tagLine].concat(lines || [], [body]).filter(Boolean).join("\n");
}

function buildSyntheticMediaStreams(item, name, meta, params) {
  meta = meta || {};
  params = params || {};
  var quality = sourceActualQualityConfig(name, "", meta);
  var realSize = sourceRealSize(meta, item);
  var dataSize = sourceDataSize(meta, item, params);
  var bitrate = sourceBitrateForMediaInfo(dataSize, params);
  var fps = sourceFrameRate(params);
  var codec = sourceCodecName(name);
  var video = videoResourceTags(name);
  var audio = audioResourceTags(name);
  var videoTitle = [quality.label, video.codec].filter(Boolean).join(" ") || "Video";
  var streams = [{
    Index: 0,
    index: 0,
    Type: "Video",
    type: "Video",
    Codec: codec || undefined,
    codec: codec || undefined,
    DisplayTitle: videoTitle,
    displayTitle: videoTitle,
    Title: videoTitle,
    title: videoTitle,
    Width: quality.width || undefined,
    width: quality.width || undefined,
    Height: quality.height || undefined,
    height: quality.height || undefined,
    Size: dataSize,
    size: dataSize,
    RealSize: realSize,
    realSize: realSize,
    BitRate: bitrate,
    Bitrate: bitrate,
    bitrate: bitrate,
    AverageFrameRate: fps,
    averageFrameRate: fps,
    RealFrameRate: fps,
    realFrameRate: fps,
    IsInterlaced: false,
    isInterlaced: false,
    Profile: codec ? (codec === "hevc" ? "Main 10" : "High") : undefined,
    profile: codec ? (codec === "hevc" ? "Main 10" : "High") : undefined,
    PixelFormat: codec ? (codec === "hevc" ? "yuv420p10le" : "yuv420p") : undefined,
    pixelFormat: codec ? (codec === "hevc" ? "yuv420p10le" : "yuv420p") : undefined,
    VideoRange: video.dynamicRange || undefined,
    videoRange: video.dynamicRange || undefined,
    VideoRangeType: video.dynamicRange || undefined,
    videoRangeType: video.dynamicRange || undefined,
    ColorSpace: undefined,
    colorSpace: undefined,
    ColorTransfer: undefined,
    colorTransfer: undefined,
    ColorPrimaries: undefined,
    colorPrimaries: undefined
  }];
  if (audio.codec || audio.channels) {
    var audioTitle = [audio.codec, audio.channels >= 8 ? "7.1" : (audio.channels >= 6 ? "5.1" : (audio.channels >= 2 ? "2.0" : ""))].filter(Boolean).join(" ") || "Audio";
    streams.push({
      Index: 1,
      index: 1,
      Type: "Audio",
      type: "Audio",
      Codec: audio.codec ? audio.codec.toLowerCase() : undefined,
      codec: audio.codec ? audio.codec.toLowerCase() : undefined,
      DisplayTitle: audioTitle,
      displayTitle: audioTitle,
      Title: audioTitle,
      title: audioTitle,
      Language: "und",
      language: "und",
      Channels: audio.channels || undefined,
      channels: audio.channels || undefined,
      ChannelLayout: audio.channels >= 8 ? "7.1" : (audio.channels >= 6 ? "5.1" : (audio.channels >= 2 ? "stereo" : undefined)),
      channelLayout: audio.channels >= 8 ? "7.1" : (audio.channels >= 6 ? "5.1" : (audio.channels >= 2 ? "stereo" : undefined)),
      SampleRate: undefined,
      sampleRate: undefined,
      IsDefault: true,
      isDefault: true
    });
  }
  return streams;
}

function applyMediaSourceFields(item, name, meta) {
  if (!item) return item;
  meta = meta || {};
  var params = meta.params || ZZ_RUNTIME_PARAMS || {};
  var realSize = sourceRealSize(meta, item);
  var size = sourceDataSize(meta, item);
  var bitrate = sourceBitrateForMediaInfo(size, params);
  var runtimeTicks = sourceRuntimeTicks(params);
  var container = sourceContainerName(name, item.url || item.videoUrl || "");
  var quality = sourceActualQualityConfig(name, "", meta);
  var video = videoResourceTags(name);
  var streams = buildSyntheticMediaStreams(item, name, meta, params);
  var mediaSourceId = item.id || ["baidu", size || "", item.url || ""].join("|");
  var dataSizeText = sourceDataSizeText(size);
  var fileName = playbackFileName(name, meta);
  var mediaSource = {
    Id: mediaSourceId,
    id: mediaSourceId,
    Name: item.displayName || sourceDisplayName(name) || "百度网盘",
    name: item.displayName || sourceDisplayName(name) || "百度网盘",
    FileName: fileName,
    fileName: fileName,
    filename: fileName,
    ServerFileName: fileName,
    server_filename: fileName,
    Path: item.url || item.videoUrl || "",
    path: item.url || item.videoUrl || "",
    Protocol: "Http",
    protocol: "Http",
    Type: "Default",
    type: "Default",
    Container: container,
    container: container,
    Size: size,
    size: size,
    FileSize: size,
    fileSize: size,
    file_size: size,
    VideoFileSize: size,
    videoFileSize: size,
    ResolutionVideoFileSize: size,
    resolutionVideoFileSize: size,
    MaxFileSize: size,
    maxFileSize: size,
    RealSize: realSize,
    realSize: realSize,
    ActualSize: realSize,
    actualSize: realSize,
    ActualFileSize: realSize,
    actualFileSize: realSize,
    FileRealSize: realSize,
    fileRealSize: realSize,
    SourceSize: realSize,
    sourceSize: realSize,
    Bitrate: bitrate,
    BitRate: bitrate,
    bitrate: bitrate,
    RunTimeTicks: runtimeTicks,
    runTimeTicks: runtimeTicks,
    SupportsDirectPlay: true,
    supportsDirectPlay: true,
    SupportsDirectStream: true,
    supportsDirectStream: true,
    SupportsTranscoding: false,
    supportsTranscoding: false,
    IsRemote: true,
    isRemote: true,
    MediaStreams: streams,
    mediaStreams: streams
  };
  item.dataSize = size;
  item.realSize = realSize;
  item.RealSize = realSize;
  item.actualSize = realSize;
  item.ActualSize = realSize;
  item.actualFileSize = realSize;
  item.fileRealSize = realSize;
  item.sourceSize = realSize;
  item.originalSize = realSize;
  item.size = size;
  item.fileSize = size;
  item.file_size = size;
  item.mediaSourceId = mediaSourceId;
  item.MediaSourceId = mediaSourceId;
  item.mediaSource = mediaSource;
  item.MediaSource = mediaSource;
  item.mediaSources = [mediaSource];
  item.MediaSources = [mediaSource];
  item.mediaStreams = streams;
  item.MediaStreams = streams;
  item.fileName = fileName;
  item.FileName = fileName;
  item.filename = fileName;
  item.file_name = fileName;
  item.server_filename = fileName;
  item.originalFileName = fileName;
  item.serverFileName = fileName;
  item.RunTimeTicks = runtimeTicks;
  item.runTimeTicks = runtimeTicks;
  item.Bitrate = bitrate;
  item.BitRate = bitrate;
  item.bitrate = bitrate;
  item.bitRate = bitrate;
  item.videoBitRate = bitrate;
  item.videoBitrate = bitrate;
  item.videoBitRateText = bitrate > 0 ? (bitrate / 1000000).toFixed(2) + "Mbps" : "";
  item.videoFileSize = size;
  item.VideoFileSize = size;
  item.videoFileSizeText = dataSizeText;
  item.resolutionVideoFileSize = size;
  item.maxFileSize = size;
  item.videoPixelSize = quality.resolution || "";
  item.videoTitle = [quality.label, video.codec].filter(Boolean).join(" ");
  item.videoRange = video.dynamicRange || "";
  item.VideoRange = video.dynamicRange || "";
  if (video.dynamicRange) item.videoRangeScore = 999999;
  item.resolutionId = quality.resolutionId;
  item.providerId = "baidu";
  item.sourceId = "baidu";
  item.sourceType = "stream";
  return item;
}

function fastPlayConfigForName(name, params) {
  return null;
}

function applyFastPlayFields(item, name, meta) {
  var cfg = fastPlayConfigForName(name, meta && meta.params || ZZ_RUNTIME_PARAMS || {});
  if (!cfg) return item;
  item.fastPlayMode = true;
  item.fastplay = true;
  item.speedup = true;
  item.speedupEnabled = true;
  item.multiThread = true;
  item.multiThreadMode = true;
  item.isMulti = true;
  item.isVideo = true;
  item.threads = cfg.threads;
  item.thread = cfg.threads;
  item.threadCount = cfg.threads;
  item.threadNum = cfg.threads;
  item.downloadThreads = cfg.threads;
  item.downloadThreadCount = cfg.threads;
  item.maxThreadCount = cfg.threads;
  item.poolSize = cfg.threads;
  item.chunkSize = cfg.chunkSize;
  item.chunk_size = cfg.chunkSize;
  item.chunk = cfg.chunkSize;
  item.segmentSize = cfg.chunkSize;
  item.downloadChunkSize = cfg.chunkSize;
  item.rangeSize = cfg.chunkSize;
  return item;
}

function decorateSourceItem(item, name, description, meta) {
  meta = meta || {};
  var cfgParams = meta.params || ZZ_RUNTIME_PARAMS || {};
  var realSize = sourceRealSize(meta, item);
  var dataSize = sourceDataSize(meta, item);
  var displayName = sourceDisplayName(name) || zzText(name) || sourcePanLabel(name);
  var fileName = playbackFileName(name, meta);
  var sizeText = sourceSizeText(name, description, meta);
  var dataSizeText = sourceDataSizeText(dataSize);
  var displaySizeText = dataSizeText || sizeText;
  var panLabel = sourcePanLabel(displayName || name);
  var episodeText = sourceEpisodeText(name, description, meta);
  var displayQuality = sourceQualityConfig(cfgParams);
  var actualQuality = sourceActualQualityConfig(fileName || name, description, meta);
  var qualityText = sourceQualityText(name, description, meta);
  var cardName = [qualityText || displayQuality.label, episodeText, displaySizeText ? zzCompactSizeText(displaySizeText) : ""].filter(Boolean).join(" ");
  item.name = cardName;
  item.title = cardName;
  item.displayName = displayName;
  item.video = videoResourceTags(fileName || name);
  item.audio = audioResourceTags(fileName || name);
  item.fileName = fileName;
  item.FileName = fileName;
  item.filename = fileName;
  item.file_name = fileName;
  item.server_filename = fileName;
  item.originalFileName = fileName;
  item.serverFileName = fileName;
  item.quality = "BD";
  item.qualityName = actualQuality.label;
  item.qualityLabel = actualQuality.label;
  item.qualityTitle = actualQuality.label;
  item.label = actualQuality.label;
  item.format = actualQuality.label;
  item.resolution = actualQuality.resolution;
  item.resolutionText = actualQuality.label;
  item.renderSize = actualQuality.resolution;
  item.renderSizeText = actualQuality.label;
  item.width = actualQuality.width || undefined;
  item.height = actualQuality.height || undefined;
  item.panType = panLabel;
  item.source = panLabel;
  item.sourceName = panLabel;
  item.group = panLabel;
  item.groupName = panLabel;
  item.subTitle = displaySizeText;
  item.subtitle = displaySizeText;
  item.remark = displaySizeText;
  item.sizeText = displaySizeText;
  item.fileSizeText = displaySizeText;
  item.realSizeText = sizeText;
  item.actualFileSizeText = sizeText;
  item.episodeText = episodeText;
  item.episode = sourceEpisodeNumber(name, description, meta);
  if (realSize > 0) {
    item.realSize = realSize;
    item.RealSize = realSize;
    item.actualSize = realSize;
    item.ActualSize = realSize;
    item.actualFileSize = realSize;
    item.fileRealSize = realSize;
    item.sourceSize = realSize;
    item.originalSize = realSize;
  }
  if (dataSize > 0) {
    item.dataSize = dataSize;
    item.size = dataSize;
    item.fileSize = dataSize;
    item.file_size = dataSize;
    item.videoFileSize = dataSize;
    item.resolutionVideoFileSize = dataSize;
    item.maxFileSize = dataSize;
    item.isFirstFileSize = true;
    var bitrate = sourceBitrateBitsPerSecond(dataSize, cfgParams);
    if (!bitrate) bitrate = sourceBitrateForMediaInfo(dataSize, cfgParams);
    if (bitrate > 0) {
      item.bitrate = bitrate;
      item.bitRate = bitrate;
      item.videoRate = bitrate;
      item.videoBitRate = bitrate;
      item.videoBitrate = bitrate;
      item.bitrateLabel = (bitrate / 1000000).toFixed(2) + "Mbps";
    }
  }
  var descText = description || "";
  item.description = [
    mediaTagLine(fileName || name, meta),
    actualQuality.label ? "清晰度: " + actualQuality.label : "",
    actualQuality.resolution ? "分辨率: " + actualQuality.resolution : "",
    displaySizeText ? "大小: " + displaySizeText : "",
    descText
  ].filter(Boolean).join("\n");
  item.link = item.link || item.url || item.videoUrl || "";
  item.isBest = true;
  item._isBest = true;
  item.isResolutionChecked = true;
  applyFastPlayFields(item, name, meta);
  item.id = [sourcePanLabel(displayName), displayName, sizeText, item.url || ""].filter(Boolean).join("|");
  applyMediaSourceFields(item, name, meta);
  return item;
}

function playbackPlayerTypeForName(name, headers) {
  return "system";
}

function attachPlaybackHeaders(item, headers) {
  if (!headers) return item;
  item.header = headers;
  item.headers = headers;
  item.customHeaders = headers;
  item.httpHeaders = headers;
  item.playHeaders = headers;
  if (headers.Cookie) {
    item.cookie = headers.Cookie;
    item.cookies = headers.Cookie;
  }
  return item;
}

function sourceFromUrl(name, url, description, headers, meta) {
  var safeUrl = normalizePlaybackUrl(url);
  var item = {
    type: "url",
    mediaType: "movie",
    name: name,
    title: name,
    description: description || "",
    url: safeUrl,
    link: safeUrl,
    videoUrl: safeUrl,
    playerType: playbackPlayerTypeForName(name, headers)
  };
  attachPlaybackHeaders(item, headers);
  return decorateSourceItem(item, name, description, meta);
}

function sourceFromRawUrl(name, url, description, headers, meta) {
  var safeUrl = String(url || "").trim().replace(/ /g, "%20");
  var item = {
    type: "url",
    mediaType: "movie",
    name: name,
    title: name,
    description: description || "",
    url: safeUrl,
    link: safeUrl,
    videoUrl: safeUrl,
    playerType: playbackPlayerTypeForName(name, headers)
  };
  attachPlaybackHeaders(item, headers);
  return decorateSourceItem(item, name, description, meta);
}

function baiduPreparePlaybackUrl(url) {
  var s = String(url || "").trim();
  var qIndex = s.indexOf("?");
  if (qIndex < 0) return s;
  var hash = "";
  var hashIndex = s.indexOf("#", qIndex + 1);
  if (hashIndex >= 0) {
    hash = s.slice(hashIndex);
    s = s.slice(0, hashIndex);
  }
  var base = s.slice(0, qIndex);
  var query = s.slice(qIndex + 1).split("&").map(function (part) {
    var eq = part.indexOf("=");
    if (eq < 0) return part;
    var key = part.slice(0, eq);
    var value = part.slice(eq + 1);
    if (key === "sign") {
      try { value = decodeURIComponent(value); } catch (e) {}
    }
    return key + "=" + value;
  }).join("&");
  return base + "?" + query + hash;
}

function playbackFlagsForName(name, params, meta) {
  meta = meta || {};
  var fileName = playbackFileName(name, meta);
  var dataSize = sourceDataSize(meta, null);
  var bitRate = sourceBitrateForMediaInfo(dataSize, params || ZZ_RUNTIME_PARAMS);
  var quality = sourceActualQualityConfig(fileName || name, "", meta);
  var parts = [
    "isVideo=true",
    "filename=" + encodeURIComponent(fileName),
    "fileName=" + encodeURIComponent(fileName),
    "server_filename=" + encodeURIComponent(fileName)
  ];
  if (quality.resolutionId) parts.push("resolutionId=" + encodeURIComponent(quality.resolutionId));
  if (dataSize > 0) {
    parts.push("videoFileSize=" + encodeURIComponent(String(Math.round(dataSize))));
    parts.push("size=" + encodeURIComponent(String(Math.round(dataSize))));
  }
  if (bitRate > 0) {
    parts.push("videoBitRate=" + encodeURIComponent(String(Math.round(bitRate))));
    parts.push("bitrate=" + encodeURIComponent(String(Math.round(bitRate))));
  }
  return "#" + parts.join("&") + "#";
}

function appendPlaybackFlags(url, name, params, meta) {
  var s = String(url || "");
  if (!s) return "";
  return s + (s.indexOf("#") >= 0 ? "" : playbackFlagsForName(name, params, meta));
}

async function sourceFromDirect(name, url, description, headers, params, meta) {
  meta = meta || {};
  meta.params = params || meta.params;
  if (/百度/.test(zzText(name))) {
    var rawBaiduUrl = baiduPreparePlaybackUrl(url);
    return sourceFromRawUrl(name, appendPlaybackFlags(rawBaiduUrl, name, params, meta), description, headers || null, meta);
  }
  var targetUrl = normalizePlaybackUrl(url);
  return sourceFromUrl(name, appendPlaybackFlags(targetUrl, name, params, meta), description, headers || null, meta);
}

function helperAvailable(name) {
  var g = typeof globalThis !== "undefined" ? globalThis : this;
  return !!g[name];
}

function filterVideosForEpisode(videos, params) {
  var ctx = zzTitleCtx(params);
  videos = (Array.isArray(videos) ? videos : []).filter(isPlayableVideoItem).filter(function (video) {
    return itemMatchesWantedTitle(helperItemName(video), video && video.vod_group || "", params, ctx);
  });
  videos = filterTinyPlayableItems(videos, params, ctx);
  var picked = ctx.wantEp
    ? zzPickByEpisode(videos, ctx.wantEp, function (video) { return video && video.vod_group; })
    : videos;
  return dedupeItemsBySize(picked);
}

function helperItemName(item) {
  return zzText((item && (item.file_name || item.name || item.FileName || item.server_filename || item.path)) || "");
}

function helperItemSize(item) {
  return zzSizeText(item && (item.size || item.Size || item.file_size || item.FileSize));
}

function helperItemSizeNumber(item) {
  return Number(item && (item.size || item.Size || item.file_size || item.FileSize) || 0);
}

function helperEpisodeNumber(item, group) {
  var ep = zzExtractEpisode(helperItemName(item));
  return ep || zzExtractEpisode(group);
}

function sortItemsBySizeDesc(items) {
  return (Array.isArray(items) ? items : []).slice().sort(function (a, b) {
    return helperItemSizeNumber(b) - helperItemSizeNumber(a);
  });
}

function itemSizeDedupeKey(item) {
  var size = helperItemSizeNumber(item);
  return size > 0 ? String(Math.round(size)) : "";
}

function dedupeItemsBySize(items) {
  var out = [];
  var seen = {};
  items = sortItemsBySizeDesc(items);
  for (var i = 0; i < items.length; i++) {
    var key = itemSizeDedupeKey(items[i]);
    if (key && seen[key]) continue;
    if (key) seen[key] = true;
    out.push(items[i]);
  }
  return out;
}

function filterTinyPlayableItems(items, params, ctx) {
  var wantEp = ctx ? ctx.wantEp : zzWantedEpisode(params);
  var isMovie = ctx ? ctx.isMovie : zzText(params && params.type).toLowerCase() === "movie";
  if (!wantEp && !isMovie) return items;
  var minBytes = 20 * 1024 * 1024;
  return (Array.isArray(items) ? items : []).filter(function (item) {
    var size = helperItemSizeNumber(item);
    return !size || size >= minBytes;
  });
}

function wantedTitleNorms(params) {
  params = params || {};
  var out = [];
  function add(v) {
    v = zzNorm(v);
    if (v && out.indexOf(v) < 0) out.push(v);
  }
  if (params.tmdbInfo) {
    add(params.tmdbInfo.title || params.tmdbInfo.name);
    add(params.tmdbInfo.originalTitle || params.tmdbInfo.originalName);
  }
  add(params.seriesName);
  add(params.title);
  add(params.name);
  return out;
}

function textMatchesWantedTitle(text, titleNorms) {
  var norm = zzNorm(text);
  if (!norm || !titleNorms.length) return false;
  for (var i = 0; i < titleNorms.length; i++) {
    if (norm.indexOf(titleNorms[i]) >= 0 || titleNorms[i].indexOf(norm) >= 0) return true;
  }
  return false;
}

function itemLooksLikeDifferentTitle(name, titleNorms) {
  if (!titleNorms.length) return false;
  var raw = String(name || "").split(/[\\/]/).pop().replace(/\.(?:mp4|mkv|avi|mov|m4v|ts|m2ts|flv|wmv|webm|rmvb)$/i, "");
  var prefix = raw.split(/\bS\d{1,2}E\d{1,4}\b|第\s*\d{1,4}\s*[集话期]|\bEP?\s*\d{1,4}\b|(?:^|[\s._\-\[\(])0*\d{1,4}(?=$|[\s._\-\]\)集话期])/i)[0] || "";
  prefix = zzText(prefix.replace(/[._\-\[\]【】()（）]/g, " "));
  if (!/[\u4e00-\u9fa5A-Za-z]{2,}/.test(prefix)) return false;
  return !textMatchesWantedTitle(prefix, titleNorms);
}

function zzTitleCtx(params) {
  return {
    titleNorms: wantedTitleNorms(params),
    wantEp: zzWantedEpisode(params),
    isMovie: zzText(params && params.type).toLowerCase() === "movie"
  };
}

function itemMatchesWantedTitle(name, group, params, ctx) {
  ctx = ctx || zzTitleCtx(params);
  var titleNorms = ctx.titleNorms;
  if (!titleNorms.length) return true;
  if (textMatchesWantedTitle(name, titleNorms)) return true;
  if (textMatchesWantedTitle(group, titleNorms)) return true;
  if (itemLooksLikeDifferentTitle(name, titleNorms)) {
    if (!ctx.wantEp && ctx.isMovie) return true;
    return false;
  }
  return true;
}

function zzPickByEpisode(items, wantEp, groupFn) {
  var eps = items.map(function (item) { return helperEpisodeNumber(item, groupFn(item)); });
  var hasEpisodeMarkers = false;
  var matched = [];
  for (var i = 0; i < items.length; i++) {
    if (eps[i]) hasEpisodeMarkers = true;
    if (eps[i] && eps[i] === wantEp) matched.push(items[i]);
  }
  return matched.length || hasEpisodeMarkers ? matched : items;
}

function sortItemsByEpisodeDesc(items, textFn) {
  return (Array.isArray(items) ? items : []).slice().sort(function (a, b) {
    var ea = zzExtractEpisode(textFn(a));
    var eb = zzExtractEpisode(textFn(b));
    if (ea || eb) return (eb || -1) - (ea || -1);
    return 0;
  });
}

function episodeSummary(items, textFn) {
  var list = (Array.isArray(items) ? items : []).slice(0, 8).map(function (item) {
    var text = textFn(item);
    var ep = zzExtractEpisode(text);
    return (ep ? "E" + ep + " " : "") + zzText(text).slice(0, 80);
  });
  return list.join(" | ");
}

function filterHelperItemsForEpisode(items, params, group) {
  var ctx = zzTitleCtx(params);
  items = (Array.isArray(items) ? items : []).filter(function (item) {
    return isPlayableVideoName(helperItemName(item));
  }).filter(function (item) {
    return itemMatchesWantedTitle(helperItemName(item), group, params, ctx);
  });
  items = filterTinyPlayableItems(items, params, ctx);
  var picked = ctx.wantEp
    ? zzPickByEpisode(items, ctx.wantEp, function () { return group; })
    : items;
  return dedupeItemsBySize(picked);
}

function panPriority(type, params) {
  var order = ["百度", "网盘"];
  var idx = order.indexOf(type);
  return idx >= 0 ? idx : order.length;
}

function panEnabled(type, params) {
  return type === "百度";
}

function sourceLimitForPan(type, params) {
  if (type === "百度" && fastLoadEnabled(params)) return 1;
  var limit = type === "百度" ? Math.max(1, zzToInt(params && params.baidu_max_files, ZZ_BUILTIN_BAIDU_MAX_FILES)) : 1;
  return limit;
}

function sortLinesByPan(lines, params) {
  return (Array.isArray(lines) ? lines : []).slice().sort(function (a, b) {
    return panPriority(a && a.panType, params) - panPriority(b && b.panType, params);
  });
}

function candidateScanLimit(params) {
  return ZZ_BUILTIN_CANDIDATE_SCAN_LIMIT;
}

function searchExtraAfterHit(params) {
  if (fastLoadEnabled(params)) return 0;
  return zzBoundInt(params && params.search_extra_after_hit, ZZ_BUILTIN_SEARCH_EXTRA_AFTER_HIT, 0, 40);
}

function shouldKeepPanLine(type, params) {
  return type === "百度" && canResolvePanType(type, params);
}

function canResolvePanType(type, params) {
  if (!panEnabled(type, params)) return false;
  if (type === "百度") return !!baiduCookie(params) || helperAvailable("Baidu2") || helperAvailable("Baidu");
  return false;
}

function resolvableTargetPans(params, targetPanType) {
  var base = targetPanType ? [targetPanType] : ["百度"];
  var out = [];
  for (var i = 0; i < base.length; i++) {
    var type = base[i];
    if (panEnabled(type, params) && canResolvePanType(type, params)) out.push(type);
  }
  return out;
}

function panLimitsReached(panCounts, params, targetPanType) {
  var pans = resolvableTargetPans(params, targetPanType);
  if (!pans.length) return false;
  for (var i = 0; i < pans.length; i++) {
    if ((panCounts[pans[i]] || 0) < sourceLimitForPan(pans[i], params)) return false;
  }
  return true;
}

function preferredOnlyLines(lines, params) {
  lines = sortLinesByPan(lines, params);
  var out = [];
  var seenPan = {};
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    if (!line) continue;
    var type = line.panType || detectPanType(line.shareUrl);
    if (!panEnabled(type, params)) continue;
    if (shouldKeepPanLine(type, params)) {
      seenPan[type] = (seenPan[type] || 0) + 1;
      out.push(line);
    }
  }
  return out;
}

function baiduPlaybackHeaders(params) {
  var headers = {
    "User-Agent": "netdisk;P2SP;2.2.91.136;android-android;",
    "Referer": "https://pan.baidu.com/"
  };
  var cookie = baiduCookie(params);
  if (cookie) headers.Cookie = cookie;
  return headers;
}

function baiduCookie(params) {
  return zzText((params && (params.baidu_cookie || params.baiduCookie)) || ZZ_RUNTIME_PARAMS.baidu_cookie || ZZ_RUNTIME_PARAMS.baiduCookie || "");
}

function setBaiduCookie(params, cookie) {
  cookie = zzText(cookie);
  if (!cookie) return;
  // 只写入当前这条分享自己的 params，避免并发解析多个分享时 BDCLND 互相串号
  if (params) params.baidu_cookie = cookie;
  else ZZ_RUNTIME_PARAMS.baidu_cookie = cookie;
}

function baiduApplyRandsk(params, randsk) {
  randsk = zzText(randsk);
  if (!randsk) return;
  var cookie = baiduCookie(params).replace(/BDCLND=[^;]*;?\s*/g, "");
  if (cookie && !/;\s*$/.test(cookie)) cookie += "; ";
  setBaiduCookie(params, cookie + "BDCLND=" + randsk);
}

function baiduBaseHeaders(params) {
  return {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*",
    "Accept-Encoding": "gzip",
    "Content-Type": "application/x-www-form-urlencoded",
    "Referer": "https://pan.baidu.com",
    "Cookie": baiduCookie(params)
  };
}

function baiduQuery(data) {
  var out = [];
  data = data || {};
  for (var k in data) {
    if (!Object.prototype.hasOwnProperty.call(data, k)) continue;
    if (data[k] == null) continue;
    out.push(encodeURIComponent(k) + "=" + encodeURIComponent(data[k]));
  }
  return out.join("&");
}

function baiduJson(resp) {
  var data = resp && resp.data;
  if (typeof data === "string") {
    try { return JSON.parse(data); } catch (e) { return {}; }
  }
  return data || {};
}

function baiduStatus(resp) {
  return Number(resp && (resp.status || resp.statusCode || resp.code) || 200);
}

async function baiduApi(path, data, headers, method, params, retry) {
  retry = retry == null ? 3 : retry;
  var fullUrl = /^https?:\/\//i.test(path) ? path : "https://pan.baidu.com/" + path.replace(/^\/+/, "");
  var mergedHeaders = Object.assign({}, baiduBaseHeaders(params), headers || {});
  var resp;
  if (String(method || "post").toLowerCase() === "get") {
    var query = baiduQuery(data);
    resp = await Widget.http.get(fullUrl + (query ? (fullUrl.indexOf("?") >= 0 ? "&" : "?") + query : ""), {
      headers: mergedHeaders,
      timeout: BAIDU_API_TIMEOUT_MS
    });
  } else {
    resp = await Widget.http.post(fullUrl, baiduQuery(data), {
      headers: mergedHeaders,
      timeout: BAIDU_API_TIMEOUT_MS
    });
  }
  var status = baiduStatus(resp);
  if ((status === 429 || status === 503) && retry > 0) {
    await zzSleep((4 - retry) * 1000);
    return baiduApi(path, data, headers, method, params, retry - 1);
  }
  return baiduJson(resp);
}

function baiduParseShare(url) {
  try {
    url = decodeURIComponent(String(url || "")).replace(/\s+/g, "");
  } catch (e) {
    url = String(url || "").replace(/\s+/g, "");
  }
  var m = url.match(/pan\.baidu\.com\/(?:s\/|wap\/init\?surl=)([^?&#]+)/i);
  if (!m) return null;
  var shareId = String(m[1] || "").replace(/^1+/, "").split("?")[0].split("#")[0];
  if (!shareId) return null;
  var pwd = "";
  var pm = url.match(/(?:提取码|密码|pwd)[:=：\s]*([^&\s#]{4})/i);
  if (pm) pwd = pm[1];
  return { shareId: shareId, sharePwd: pwd };
}

function sha1Hex(message) {
  function rotl(n, s) { return (n << s) | (n >>> (32 - s)); }
  function hex(n) {
    var s = "";
    for (var i = 7; i >= 0; i--) s += ((n >>> (i * 4)) & 0x0f).toString(16);
    return s;
  }
  function utf8Bytes(text) {
    var encoded = encodeURIComponent(String(text || ""));
    var out = "";
    for (var bi = 0; bi < encoded.length; bi++) {
      if (encoded.charAt(bi) === "%") {
        out += String.fromCharCode(parseInt(encoded.slice(bi + 1, bi + 3), 16));
        bi += 2;
      } else {
        out += encoded.charAt(bi);
      }
    }
    return out;
  }
  var msg = utf8Bytes(message);
  var words = [];
  for (var i = 0; i < msg.length; i++) {
    words[i >> 2] |= msg.charCodeAt(i) << (24 - (i % 4) * 8);
  }
  words[msg.length >> 2] |= 0x80 << (24 - (msg.length % 4) * 8);
  words[(((msg.length + 8) >> 6) << 4) + 15] = msg.length * 8;
  var h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
  for (var block = 0; block < words.length; block += 16) {
    var w = [];
    for (i = 0; i < 80; i++) {
      w[i] = i < 16 ? (words[block + i] || 0) : rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    }
    var a = h0, b = h1, c = h2, d = h3, e = h4;
    for (i = 0; i < 80; i++) {
      var f, k;
      if (i < 20) { f = (b & c) | ((~b) & d); k = 0x5a827999; }
      else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
      else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; }
      else { f = b ^ c ^ d; k = 0xca62c1d6; }
      var temp = (rotl(a, 5) + f + e + k + w[i]) | 0;
      e = d; d = c; c = rotl(b, 30); b = a; a = temp;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0; h4 = (h4 + e) | 0;
  }
  return hex(h0) + hex(h1) + hex(h2) + hex(h3) + hex(h4);
}

function zzUtf8Bytes(text) {
  var encoded = encodeURIComponent(String(text || ""));
  var out = [];
  for (var i = 0; i < encoded.length; i++) {
    if (encoded.charAt(i) === "%") {
      out.push(parseInt(encoded.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      out.push(encoded.charCodeAt(i));
    }
  }
  return out;
}

function sha256Hex(message) {
  function rotr(n, x) { return (x >>> n) | (x << (32 - n)); }
  function hex(n) { return ("00000000" + (n >>> 0).toString(16)).slice(-8); }
  var k = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  var bytes = zzUtf8Bytes(message);
  var bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  for (var bi = 7; bi >= 0; bi--) bytes.push((bitLen / Math.pow(2, bi * 8)) & 255);
  var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  for (var i = 0; i < bytes.length; i += 64) {
    var w = [];
    for (var j = 0; j < 16; j++) w[j] = ((bytes[i + j * 4] << 24) | (bytes[i + j * 4 + 1] << 16) | (bytes[i + j * 4 + 2] << 8) | bytes[i + j * 4 + 3]) >>> 0;
    for (j = 16; j < 64; j++) {
      var s0 = rotr(7, w[j - 15]) ^ rotr(18, w[j - 15]) ^ (w[j - 15] >>> 3);
      var s1 = rotr(17, w[j - 2]) ^ rotr(19, w[j - 2]) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
    }
    var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
    for (j = 0; j < 64; j++) {
      var S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      var ch = (e & f) ^ ((~e) & g);
      var temp1 = (hh + S1 + ch + k[j] + w[j]) >>> 0;
      var S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var temp2 = (S0 + maj) >>> 0;
      hh = g; g = f; f = e; e = (d + temp1) >>> 0; d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    h[0] = (h[0] + a) >>> 0; h[1] = (h[1] + b) >>> 0; h[2] = (h[2] + c) >>> 0; h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0; h[5] = (h[5] + f) >>> 0; h[6] = (h[6] + g) >>> 0; h[7] = (h[7] + hh) >>> 0;
  }
  return h.map(hex).join("");
}

var BAIDU_COOKIE_DIGEST_MEMO = { src: null, out: "" };

function baiduCookieDigest(params) {
  var cookie = baiduCookie(params)
    .replace(/BDCLND=[^;]*;?\s*/g, "")
    .split(";")
    .map(function (part) { return zzText(part); })
    .filter(Boolean)
    .join(";");
  if (!cookie) return "nocookie";
  if (BAIDU_COOKIE_DIGEST_MEMO.src === cookie) return BAIDU_COOKIE_DIGEST_MEMO.out;
  var out = sha256Hex(cookie).slice(0, 32);
  BAIDU_COOKIE_DIGEST_MEMO.src = cookie;
  BAIDU_COOKIE_DIGEST_MEMO.out = out;
  return out;
}

async function baiduGetUid(params) {
  var cookie = baiduCookie(params);
  if (!cookie) return "";
  var digest = baiduCookieDigest(params);
  var cacheKey = "uid::" + digest;
  var cached = zzCacheGetWithTtl(BAIDU_UID_CACHE, cacheKey, BAIDU_UID_CACHE_TTL_MS);
  if (cached) {
    ;
    return cached;
  }
  var storageKey = "zhizhen.baidu.uid." + digest;
  cached = zzStorageGet(storageKey, BAIDU_UID_CACHE_TTL_MS);
  if (cached) {
    zzCacheSet(BAIDU_UID_CACHE, cacheKey, cached);
    ;
    return cached;
  }
  if (BAIDU_UID_PENDING_CACHE[cacheKey]) {
    ;
    return BAIDU_UID_PENDING_CACHE[cacheKey];
  }
  ;
  var pending = Widget.http.get("https://mbd.baidu.com/userx/v1/info/get?appname=baiduboxapp&fields=%20%20%20%20%20%20%20%20%5B%22bg_image%22,%22member%22,%22uid%22,%22avatar%22,%20%22avatar_member%22%5D&client&clientfrom&lang=zh-cn&tpl&ttt", {
    headers: {
      "User-Agent": baiduBaseHeaders(params)["User-Agent"],
      "Cookie": cookie
    },
    timeout: 20000
  }).then(function (resp) {
    var data = baiduJson(resp);
    var uid = data && data.data && data.data.fields && data.data.fields.uid || "";
    if (uid) {
      zzCacheSet(BAIDU_UID_CACHE, cacheKey, uid);
      zzStorageSet(storageKey, uid);
    }
    return uid;
  }).then(function (uid) {
    delete BAIDU_UID_PENDING_CACHE[cacheKey];
    return uid;
  }, function (e) {
    delete BAIDU_UID_PENDING_CACHE[cacheKey];
    throw e;
  });
  BAIDU_UID_PENDING_CACHE[cacheKey] = pending;
  return pending;
}

async function baiduShareToken(shareData, params) {
  var cacheKey = shareData.shareId + "::" + (shareData.sharePwd || "") + "::" + baiduCookieDigest(params);
  var cached = zzCacheGet(BAIDU_SHARE_CACHE, cacheKey);
  if (cached) {
    baiduApplyRandsk(params, cached.randsk);
    ;
    return cached;
  }
  ;
  var verifyPromise = baiduApi("share/verify?t=" + Date.now() + "&surl=" + encodeURIComponent(shareData.shareId), {
    pwd: shareData.sharePwd || ""
  }, null, "post", params);
  var listPromise = baiduApi("share/list", {
    shorturl: shareData.shareId,
    root: 1,
    page: 1,
    num: 100
  }, null, "get", params);
  listPromise.catch(function () {});
  var verify = await verifyPromise;
  if (verify && verify.randsk) {
    baiduApplyRandsk(params, verify.randsk);
  }
  if (verify && verify.errno !== 0) {
    console.warn("[zhizhen] baidu verify failed", { errno: verify.errno });
  }
  var listData = await listPromise;
  if (listData && listData.errno !== 0 && verify && verify.randsk) {
    listData = await baiduApi("share/list", {
      shorturl: shareData.shareId,
      root: 1,
      page: 1,
      num: 100
    }, null, "get", params);
  }
  if (listData && listData.errno !== 0) {
    console.warn("[zhizhen] baidu list failed", { errno: listData.errno });
  }
  var token = {
    list: listData && listData.list || [],
    uk: listData && (listData.uk || listData.share_uk) || "",
    shareid: listData && listData.share_id || verify && verify.share_id || "",
    randsk: verify && verify.randsk || ""
  };
  if (token.shareid && token.uk) zzCacheSet(BAIDU_SHARE_CACHE, cacheKey, token);
  return token;
}

async function baiduListShareVideos(shareUrl, params) {
  var shareData = baiduParseShare(shareUrl);
  if (!shareData) return [];
  var wantEp = zzWantedEpisode(params);
  var fastStop = fastLoadEnabled(params) && wantEp > 0;
  var maxMatches = Math.max(1, sourceLimitForPan("百度", params));
  var cacheKey = [
    shareData.shareId,
    shareData.sharePwd || "",
    baiduCookieDigest(params),
    "ep=" + (wantEp || "all"),
    "mode=" + loadSpeedMode(params),
    "limit=" + maxMatches
  ].join("::");
  var cached = zzCacheGet(BAIDU_VIDEO_LIST_CACHE, cacheKey);
  if (cached) return cached;
  var token = await baiduShareToken(shareData, params);
  if (!token || !token.shareid || !token.uk) return [];

  function itemMatchesWanted(item, group) {
    if (wantEp <= 0) return false;
    var ep = zzExtractEpisode(item && item.server_filename || "");
    if (!ep) ep = zzExtractEpisode(group);
    return ep === wantEp;
  }
  function toVideo(item, group) {
    return {
      fid: item.fs_id,
      file_name: item.server_filename,
      size: item.size,
      vod_group: group || "",
      shareId: shareData.shareId,
      baiduToken: token
    };
  }
  function listDir(dirPath, dirFsId) {
    return baiduApi("share/list", {
      sekey: token.randsk,
      uk: token.uk,
      shareid: token.shareid,
      page: 1,
      num: 100,
      dir: "/sharelink" + token.shareid + "-" + dirFsId + dirPath
    }, null, "get", params);
  }

  var videos = [];

  if (fastStop) {
    // 极速 + 指定集数：命中即停，保持串行以便尽早退出；排序键只算一次
    var matchedCount = 0;
    var matchedSizes = {};
    var stopped = false;
    var orderedList = function (list, group) {
      list = (Array.isArray(list) ? list : []).slice();
      var keyed = list.map(function (item) {
        return { item: item, m: itemMatchesWanted(item, group) ? 1 : 0, s: helperItemSizeNumber(item) };
      });
      keyed.sort(function (a, b) { return (b.m - a.m) || (b.s - a.s); });
      return keyed.map(function (k) { return k.item; });
    };
    var addVideo = function (item, group) {
      var video = toVideo(item, group);
      videos.push(video);
      if (itemMatchesWanted(item, group)) {
        var sizeKey = itemSizeDedupeKey(video) || ("unknown:" + matchedCount);
        if (!matchedSizes[sizeKey]) {
          matchedSizes[sizeKey] = true;
          matchedCount++;
        }
        if (matchedCount >= maxMatches) {
          stopped = true;
          return true;
        }
      }
      return false;
    };
    var walk = async function (dirPath, dirFsId, group) {
      if (stopped) return;
      var data = await listDir(dirPath, dirFsId);
      var list = orderedList(data && data.list || [], group);
      for (var i = 0; i < list.length; i++) {
        if (stopped) break;
        var item = list[i] || {};
        if (String(item.isdir) === "1") {
          await walk(dirPath + "/" + item.server_filename, item.fs_id, group ? group + "/" + item.server_filename : item.server_filename);
        } else if (isPlayableVideoName(item.server_filename || "")) {
          if (addVideo(item, group)) break;
        }
      }
    };
    var root = orderedList(token.list || [], "");
    for (var i = 0; i < root.length; i++) {
      if (stopped) break;
      var item = root[i] || {};
      if (String(item.isdir) === "1") {
        await walk("/" + item.server_filename, item.fs_id, item.server_filename || "");
      } else if (isPlayableVideoName(item.server_filename || "")) {
        if (addVideo(item, "")) break;
      }
    }
  } else {
    // 需要完整遍历：同层子目录并发拉取（受全局并发数限制），结果仍按原深度优先顺序合并
    var active = 0;
    var waiters = [];
    var acquire = function () {
      if (active < BAIDU_LIST_CONCURRENCY) { active++; return Promise.resolve(); }
      return new Promise(function (resolve) { waiters.push(resolve); });
    };
    var release = function () {
      var next = waiters.shift();
      if (next) next(); else active--;
    };
    var collectItems = function (list, dirPath, group) {
      return Promise.all((Array.isArray(list) ? list : []).map(function (item) {
        item = item || {};
        if (String(item.isdir) === "1") {
          var name = item.server_filename;
          return collectDir(dirPath + "/" + name, item.fs_id, group ? group + "/" + name : name);
        }
        if (isPlayableVideoName(item.server_filename || "")) return [toVideo(item, group)];
        return [];
      })).then(function (parts) {
        return [].concat.apply([], parts);
      });
    };
    var collectDir = async function (dirPath, dirFsId, group) {
      await acquire();
      var data;
      try { data = await listDir(dirPath, dirFsId); } finally { release(); }
      return collectItems(data && data.list || [], dirPath, group);
    };
    // 根目录条目：目录的 dirPath 为 "/名称"，与原逻辑保持一致
    videos = await Promise.all((token.list || []).map(function (item) {
      item = item || {};
      if (String(item.isdir) === "1") {
        return collectDir("/" + item.server_filename, item.fs_id, item.server_filename || "");
      }
      if (isPlayableVideoName(item.server_filename || "")) return [toVideo(item, "")];
      return [];
    })).then(function (parts) { return [].concat.apply([], parts); });
  }

  if (videos.length) zzCacheSet(BAIDU_VIDEO_LIST_CACHE, cacheKey, videos);
  return videos;
}

async function baiduDirectPlayUrl(video, params, uidPromise) {
  var token = video && video.baiduToken || {};
  var cacheKey = token.shareid && token.uk && video && video.fid
    ? [token.shareid, token.uk, video.fid, baiduCookieDigest(params)].join("::")
    : "";
  if (cacheKey) {
    var cached = zzCacheGet(BAIDU_DIRECT_CACHE, cacheKey);
    if (cached) {
      ;
      return cached;
    }
    ;
  }
  var uid = uidPromise ? await uidPromise.catch(function () { return ""; }) : await baiduGetUid(params);
  var bdussMatch = baiduCookie(params).match(/BDUSS=([^;]+)/);
  if (!uid || !bdussMatch) return "";
  var time = String(Date.now());
  var rand = sha1Hex(sha1Hex(bdussMatch[1]) + uid + "ebrcUYiuxaZv2XGu7KIYKxUrqfnOfpDF" + time + BAIDU_UZ_DEVUID + "11.30.2ae5821440fab5e1a61a025f014bd8972");
  var data = await baiduApi("share/list", {
    shareid: token.shareid,
    uk: token.uk,
    fid: video.fid,
    sekey: token.randsk,
    origin: "dlna",
    devuid: BAIDU_UZ_DEVUID,
    clienttype: 1,
    channel: "android_12_zhao_bd-netdisk_1024266h",
    version: "11.30.2",
    time: time,
    rand: rand
  }, {
    "User-Agent": "netdisk;P2SP;2.2.91.136;android-android;",
    "Cookie": baiduCookie(params)
  }, "get", params);
  var list = data && data.list || [];
  var dlink = list[0] && list[0].dlink || "";
  if (dlink && cacheKey) zzCacheSet(BAIDU_DIRECT_CACHE, cacheKey, dlink);
  return dlink;
}

async function baiduSourceFromVideo(video, line, params, uidPromise) {
  video = video || {};
  var directUrl = await baiduDirectPlayUrl(video, params, uidPromise);
  if (!directUrl) return null;
  var vName = video.file_name || "";
  var vSize = zzSizeText(video.size);
  var vDesc = [line.title, video.vod_group, vName, vSize ? "大小: " + vSize : "", line.shareUrl].filter(Boolean).join("\n");
  return sourceFromDirect("至臻[盘] 百度 " + vName + (vSize ? " " + vSize : ""), directUrl, vDesc, baiduPlaybackHeaders(params), params, { name: vName, size: Number(video.size || 0) });
}

async function baiduSourcesFromVideos(videos, line, params, uidPromise, maxFiles) {
  videos = Array.isArray(videos) ? videos : [];
  maxFiles = Math.max(1, Number(maxFiles || 1));
  var concurrency = fastLoadEnabled(params) ? 1 : BAIDU_DIRECT_CONCURRENCY_FULL;
  var out = [];
  ;
  for (var i = 0; i < videos.length && out.length < maxFiles; i += concurrency) {
    var remaining = maxFiles - out.length;
    var batch = videos.slice(i, i + Math.min(concurrency, remaining));
    var sources = await Promise.all(batch.map(function (video) {
      return baiduSourceFromVideo(video, line, params, uidPromise).catch(function (e) {
        console.warn("[zhizhen] baidu direct source failed", { message: e && e.message || String(e) });
        return null;
      });
    }));
    for (var si = 0; si < sources.length && out.length < maxFiles; si++) {
      if (sources[si]) out.push(sources[si]);
    }
  }
  return out;
}

function flattenBaiduItems(data) {
  var out = [];
  if (Array.isArray(data)) return data;
  for (var key in data || {}) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) continue;
    var value = data[key];
    if (Array.isArray(value)) {
      for (var i = 0; i < value.length; i++) out.push(value[i]);
    }
  }
  return out;
}

async function resolveBaiduDirect(line, params) {
  var helper = helperAvailable("Baidu2") ? Baidu2 : (helperAvailable("Baidu") ? Baidu : null);
  var baiduStartedAt = Date.now();
  ;
  if (!helper && baiduCookie(params)) {
    var uidPromise = baiduGetUid(params);
    var rawVideos = await baiduListShareVideos(line.shareUrl, params);
    if (rawVideos.length && rawVideos[0] && rawVideos[0].baiduToken) baiduApplyRandsk(params, rawVideos[0].baiduToken.randsk);
    var videos = filterVideosForEpisode(rawVideos, params);
    if (!videos.length && rawVideos.length && !zzWantedEpisode(params)) {
      console.warn("[zhizhen] baidu title filter fallback", {
        rawCount: rawVideos.length,
        lineTitle: line && line.title || "",
        sample: episodeSummary(rawVideos, function (video) {
          return [video && video.vod_group, helperItemName(video)].filter(Boolean).join(" ");
        })
      });
      videos = sortItemsByEpisodeDesc(rawVideos, function (video) {
        return [video && video.vod_group, helperItemName(video)].filter(Boolean).join(" ");
      });
    }
    ;
    var nativeMax = sourceLimitForPan("百度", params);
    var nativeOut = await baiduSourcesFromVideos(videos, line, params, uidPromise, nativeMax);
    ;
    return nativeOut;
  }
  if (!helper || typeof helper.getShareData !== "function" || typeof helper.getAppShareUrl !== "function") {
    console.warn("[zhizhen] baidu helper unavailable");
    return [];
  }
  var data = await helper.getShareData(line.shareUrl);
  var rawItems = flattenBaiduItems(data);
  var items = filterHelperItemsForEpisode(rawItems, params, line.title);
  if (!items.length && rawItems.length && !zzWantedEpisode(params)) {
    console.warn("[zhizhen] baidu helper title filter fallback", { rawCount: rawItems.length, lineTitle: line && line.title || "" });
    items = rawItems.filter(function (item) { return isPlayableVideoName(helperItemName(item)); });
  }
  var maxFiles = sourceLimitForPan("百度", params);
  var out = [];
  for (var i = 0; i < items.length && out.length < maxFiles; i++) {
    var item = items[i] || {};
    var name = helperItemName(item);
    var size = helperItemSize(item);
    var path = item.path || item.Path || "";
    var uk = item.uk || item.ukey || item.user_id || item.userId || "";
    var shareId = item.shareid || item.share_id || item.shareId || "";
    var fsId = item.fsid || item.fs_id || item.fsId || item.id || "";
    if (!path || !uk || !shareId || !fsId) {
      console.warn("[zhizhen] baidu item missing fields:", { hasPath: !!path, hasUk: !!uk, hasShareId: !!shareId, hasFsId: !!fsId });
      continue;
    }
    var url = await helper.getAppShareUrl(path, uk, shareId, fsId);
    if (!url) continue;
    var desc = [line.title, name, size ? "大小: " + size : "", line.shareUrl].filter(Boolean).join("\n");
    var source = await sourceFromDirect("至臻[盘] 百度 " + name + (size ? " " + size : ""), url, desc, baiduPlaybackHeaders(params), params, { name: name, size: helperItemSizeNumber(item) });
    if (source) out.push(source);
  }
  ;
  return out;
}

async function resolveWithHelpers(line, params) {
  var type = line && (line.panType || detectPanType(line.shareUrl));
  if (type !== "百度") return [];
  try {
    return await resolveBaiduDirect(line, params);
  } catch (e) {
    console.warn("[zhizhen] baidu resolve failed:", e && e.message || e);
    return [];
  }
}

async function resolvePlayableLine(line, params) {
  if (!line || !qpShareUrl(line.shareUrl, "")) return [];
  var own = Object.assign({}, params || {});
  var cookie = baiduCookie(own);
  if (cookie) own.baidu_cookie = cookie;
  return resolveWithHelpers(line, own);
}

function zzSourceKey(source) {
  source = source || {};
  return source.name || source.description || source.url || "";
}

function filterLinesForEpisode(lines, params) {
  var wantEp = zzWantedEpisode(params);
  if (!wantEp) return lines;
  var matched = lines.filter(function (line) {
    var ep = zzExtractEpisode(line.title);
    return ep && ep === wantEp;
  });
  return matched.length ? matched : lines;
}

function buildSearchKeywords(params) {
  params = params || {};
  var keys = [];
  function add(v) {
    v = zzCleanTitle(v);
    if (v && keys.indexOf(v) < 0) keys.push(v);
  }
  var baseTitles = [];
  function addBase(v) {
    v = zzCleanTitle(v);
    if (v && baseTitles.indexOf(v) < 0) baseTitles.push(v);
  }
  if (params.tmdbInfo) {
    addBase(params.tmdbInfo.title || params.tmdbInfo.name);
    addBase(params.tmdbInfo.originalTitle || params.tmdbInfo.originalName);
  }
  addBase(params.seriesName);
  addBase(params.title);
  addBase(params.name);
  var wantEp = zzWantedEpisode(params);
  var fast = fastLoadEnabled(params);
  if (wantEp && !fast) {
    for (var bi = 0; bi < baseTitles.length; bi++) {
      add(baseTitles[bi] + " 第" + wantEp + "集");
      add(baseTitles[bi] + " " + wantEp);
    }
  }
  for (var bj = 0; bj < baseTitles.length; bj++) add(baseTitles[bj]);
  if (wantEp && fast) {
    for (var fk = 0; fk < baseTitles.length; fk++) {
      add(baseTitles[fk] + " 第" + wantEp + "集");
      add(baseTitles[fk] + " " + wantEp);
    }
  }
  add(params.episodeName);
  add(searchKeywordFromParams(params));
  return keys;
}

function searchKeywordFromParams(params) {
  params = params || {};
  return zzText(params.keyword || params.searchWord || params.search_word || params.search_query
    || params.query || params.q || params.wd || params.text || "");
}

async function search(params) {
  params = params || {};
  zzSyncParams(params);
  var keyword = searchKeywordFromParams(params);
  if (!keyword) return [];
  return zzSearchAll(keyword, params);
}

var ZZ_CHILD_ITEM_FIELDS = [
  "video",
  "audio",
  "fileName",
  "FileName",
  "filename",
  "file_name",
  "server_filename",
  "originalFileName",
  "serverFileName",
  "subTitle",
  "subtitle",
  "remark",
  "description",
  "quality",
  "qualityName",
  "qualityLabel",
  "qualityTitle",
  "label",
  "format",
  "resolution",
  "resolutionText",
  "renderSize",
  "renderSizeText",
  "width",
  "height",
  "url",
  "header",
  "headers",
  "customHeaders",
  "fastPlayMode",
  "fastplay",
  "speedup",
  "speedupEnabled",
  "multiThread",
  "multiThreadMode",
  "isMulti",
  "isVideo",
  "threads",
  "thread",
  "threadCount",
  "threadNum",
  "downloadThreads",
  "downloadThreadCount",
  "maxThreadCount",
  "poolSize",
  "chunkSize",
  "chunk_size",
  "chunk",
  "segmentSize",
  "downloadChunkSize",
  "rangeSize",
  "dataSize",
  "realSize",
  "RealSize",
  "actualSize",
  "ActualSize",
  "actualFileSize",
  "fileRealSize",
  "sourceSize",
  "originalSize",
  "size",
  "fileSize",
  "file_size",
  "videoFileSize",
  "videoFileSizeText",
  "resolutionVideoFileSize",
  "maxFileSize",
  "isFirstFileSize",
  "bitrate",
  "bitRate",
  "BitRate",
  "Bitrate",
  "videoRate",
  "videoBitRate",
  "videoBitrate",
  "videoBitRateText",
  "bitrateLabel",
  "videoPixelSize",
  "videoTitle",
  "videoRange",
  "VideoRange",
  "videoRangeScore",
  "resolutionId",
  "mediaSourceId",
  "MediaSourceId",
  "mediaSource",
  "MediaSource",
  "mediaSources",
  "MediaSources",
  "mediaStreams",
  "MediaStreams",
  "RunTimeTicks",
  "runTimeTicks",
  "providerId",
  "sourceId",
  "sourceType",
  "isBest",
  "_isBest",
  "isResolutionChecked"
];

function zzChildItemFromSource(src, link, lineIndex, sourceIndex) {
  var item = {
    id: src.id || String(link) + "#" + lineIndex + "." + sourceIndex,
    type: "url",
    title: src.name,
    name: src.name
  };
  for (var k = 0; k < ZZ_CHILD_ITEM_FIELDS.length; k++) {
    var key = ZZ_CHILD_ITEM_FIELDS[k];
    item[key] = src[key];
  }
  item.link = src.link || src.url;
  item.videoUrl = src.url;
  item.playerType = src.playerType || "system";
  return item;
}

async function loadDetail(link) {
  var params = ZZ_RUNTIME_PARAMS || {};
  var detail = await zzLoadDetailObject(link, params);
  var lines = preferredOnlyLines(filterLinesForEpisode(detail.lines || [], params), params);
  var childItems = [];
  var seenSources = {};
  var seenSourceSizes = {};
  var panCounts = {};
  for (var i = 0; i < lines.length; i++) {
    var panType = lines[i] && (lines[i].panType || detectPanType(lines[i].shareUrl)) || "";
    var panLimit = sourceLimitForPan(panType, params);
    if ((panCounts[panType] || 0) >= panLimit) continue;
    var sources = await resolvePlayableLine(lines[i], params);
    for (var si = 0; si < sources.length; si++) {
      if ((panCounts[panType] || 0) >= panLimit) break;
      var key = zzSourceKey(sources[si]);
      if (seenSources[key]) continue;
      var sizeKey = sourceSizeDedupeKey(sources[si]);
      if (sizeKey && seenSourceSizes[sizeKey]) continue;
      seenSources[key] = true;
      if (sizeKey) seenSourceSizes[sizeKey] = true;
      panCounts[panType] = (panCounts[panType] || 0) + 1;
      childItems.push(zzChildItemFromSource(sources[si], link, i, si));
    }
  }
  detail.childItems = sortSourcesByPan(childItems, params);
  delete detail.lines;
  return detail;
}

function resourceCacheKey(params, panType) {
  params = params || {};
  return [
    WidgetMetadata && WidgetMetadata.version || "",
    "百度",
    params.title || "",
    params.seriesName || "",
    params.name || "",
    params.episodeName || "",
    zzWantedEpisode(params) || params.episode || "",
    qpFast(params),
    qpHost(params),
    params.link || "",
    params.season || "",
    params.baidu_max_files || ZZ_BUILTIN_BAIDU_MAX_FILES,
    candidateScanLimit(params),
    params.search_extra_after_hit || ZZ_BUILTIN_SEARCH_EXTRA_AFTER_HIT,
    loadSpeedMode(params),
    sourceQualityConfig(params).value,
    !!baiduCookie(params)
  ].join("||");
}

function sourcePanType(source) {
  source = source || {};
  return source.panType || sourcePanLabel(source.displayName || source.name || source.title || "");
}

function sourceSizeNumber(source) {
  source = source || {};
  return Number(
    source.realSize || source.RealSize || source.actualSize || source.ActualSize ||
    source.actualFileSize || source.fileRealSize || source.sourceSize || source.originalSize ||
    source.size || source.fileSize || source.file_size || source.videoFileSize ||
    source.resolutionVideoFileSize || source.maxFileSize || 0
  ) || 0;
}

function sourceSizeDedupeKey(source) {
  var size = sourceSizeNumber(source);
  return size > 0 ? String(Math.round(size)) : "";
}

function sortSourcesByPan(sources, params) {
  return (Array.isArray(sources) ? sources : []).slice().sort(function (a, b) {
    var panDelta = panPriority(sourcePanType(a), params) - panPriority(sourcePanType(b), params);
    if (panDelta) return panDelta;
    return sourceSizeNumber(b) - sourceSizeNumber(a);
  });
}

async function loadResourceForPan(params, panType) {
  return loadResourceAll(params || {}, "百度");
}

async function loadResource(params) {
  return loadResourceForPan(params, "百度");
}

async function loadResourceAll(params, panType) {
  params = params || {};
  zzSyncParams(params);
  panType = "百度";
  var key = resourceCacheKey(params, panType);
  var cached = zzCacheGet(ZZ_RESOURCE_CACHE, key);
  if (cached) return cached;
  var promise = loadResourceUncached(Object.assign({}, params), panType).then(function (sources) {
    if (!sources.length) delete ZZ_RESOURCE_CACHE[key];
    return sources;
  }).catch(function (e) {
    delete ZZ_RESOURCE_CACHE[key];
    throw e;
  });
  return zzCacheSet(ZZ_RESOURCE_CACHE, key, promise);
}

function resourceCandidateKey(item) {
  if (String(item.id || "").indexOf("quanpan:") === 0) return item.id;
  return item.link || item.id || item.title || "";
}

function addSearchCandidates(results, keyword, params, candidates, seenCandidate, scanLimit) {
  var before = candidates.length;
  var ranked = zzRankItems(results || [], params, keyword);
  for (var ri = 0; ri < ranked.length && candidates.length < scanLimit; ri++) {
    var item = ranked[ri] || {};
    var cKey = resourceCandidateKey(item);
    if (!cKey || seenCandidate[cKey]) continue;
    seenCandidate[cKey] = true;
    item._zzKeyword = keyword;
    candidates.push(item);
  }
  return candidates.length - before;
}

async function searchKeywordForResource(keyword, params) {
  var searchStartedAt = Date.now();
  var searchParams = Object.assign({}, params || {}, { _zzHttpTimeoutMs: ZZ_RESOURCE_SEARCH_TIMEOUT_MS });
  var results = await zzSearchAll(keyword, searchParams);
  ;
  return { keyword: keyword, results: results };
}

function zzHasTimer() {
  var g = typeof globalThis !== "undefined" ? globalThis : this;
  return !!g && typeof g.setTimeout === "function";
}

async function searchCandidatesForResource(keywords, params, scanLimit, seenCandidate) {
  seenCandidate = seenCandidate || Object.create(null);
  var candidates = [];
  if (fastLoadEnabled(params) && !params._zzResourceRetry) {
    // 按优先级依次取结果；首选关键词慢（>HEDGE_MS）时，提前发起下一个关键词，
    // 首选命中则其结果优先，因此结果与原串行逻辑一致，只是少等一轮。
    var recs = [];
    var started = 0;
    var canHedge = zzHasTimer();
    var launch = function () {
      var rec = { keyword: keywords[started++], done: false, ok: false, results: [] };
      rec.p = searchKeywordForResource(rec.keyword, params).then(function (r) {
        rec.ok = true;
        rec.results = r.results;
      }, function (e) {
        console.warn("[quanpan] 关键词搜索失败:", e && e.message || String(e));
      }).then(function () { rec.done = true; });
      recs.push(rec);
    };
    if (keywords.length) launch();
    for (var i = 0; i < keywords.length; i++) {
      if (i >= recs.length) launch();
      var rec = recs[i];
      if (canHedge && !rec.done && started < keywords.length) {
        await Promise.race([rec.p, zzSleep(ZZ_KEYWORD_HEDGE_MS)]);
        if (!rec.done && started < keywords.length) launch();
      }
      await rec.p;
      if (rec.ok) {
        addSearchCandidates(rec.results, rec.keyword, params, candidates, seenCandidate, scanLimit);
        if (candidates.length) return { candidates: candidates, usedKeyword: rec.keyword };
      }
    }
    return { candidates: [], usedKeyword: "" };
  }
  var replies = await Promise.all(keywords.map(function(keyword) {
    return searchKeywordForResource(keyword, params).catch(function(e) {
      console.warn("[quanpan] 关键词搜索失败:", e && e.message || String(e));
      return { keyword: keyword, results: [] };
    });
  }));
  for (var j = 0; j < replies.length && candidates.length < scanLimit; j++) {
    addSearchCandidates(replies[j].results, replies[j].keyword, params, candidates, seenCandidate, scanLimit);
  }
  return { candidates: candidates, usedKeyword: candidates[0] && candidates[0]._zzKeyword || "" };
}

// 打开一个候选并解析其下所有分享行；不依赖/不修改全局计数，便于并发预取。
async function zzResolveCandidate(best, params, panCounts) {
  var detail = await zzLoadDetailObject(best.link, params);
  var rawLines = filterLinesForEpisode(detail.lines || [], params);
  rawLines = rawLines.filter(function (line) {
    return (line && (line.panType || detectPanType(line.shareUrl)) || "") === "百度";
  });
  var lines = preferredOnlyLines(rawLines, params);
  var fast = fastLoadEnabled(params);
  var lineConcurrency = fast ? 1 : BAIDU_DIRECT_CONCURRENCY_FULL;
  var resolved = [];
  for (var li = 0; li < lines.length;) {
    var jobs = [];
    var reservedPanCounts = {};
    while (li < lines.length && jobs.length < lineConcurrency) {
      var line = lines[li++];
      var jobPanType = line && (line.panType || detectPanType(line.shareUrl)) || "";
      var panLimit = sourceLimitForPan(jobPanType, params);
      var reserved = reservedPanCounts[jobPanType] || 0;
      if ((panCounts[jobPanType] || 0) + reserved >= panLimit) continue;
      reservedPanCounts[jobPanType] = reserved + 1;
      jobs.push({ line: line, panType: jobPanType });
    }
    if (!jobs.length) continue;
    var batch = await Promise.all(jobs.map(function (job) {
      var attempt = function () {
        return resolvePlayableLine(job.line, params).catch(function (e) {
          console.warn("[zhizhen] resolved pan failed", { panType: job.panType, message: e && e.message || String(e) });
          return [];
        });
      };
      return attempt().then(function (sources) {
        sources = sources || [];
        // 普通模式：空结果重试一次（与原逻辑一致，但同批并发重试）
        return !fast && !sources.length ? attempt() : sources;
      }).then(function (sources) {
        return { line: job.line, panType: job.panType, sources: sources || [] };
      });
    }));
    for (var bi = 0; bi < batch.length; bi++) resolved.push(batch[bi]);
  }
  return { detail: detail, resolved: resolved };
}

async function loadResourceUncached(params, targetPanType) {
  params = params || {};
  targetPanType = "百度";
  params._zzResourceLoad = true;
  zzSyncParams(params);
  if (targetPanType && !panEnabled(targetPanType, params)) return [];
  var keywords = buildSearchKeywords(params);
  var extraAfterHit = searchExtraAfterHit(params);
  if (!keywords.length && !qpRoute(params.link)) return [];

  // 与搜索阶段并行：提前拉取并缓存百度 uid（首次/缓存过期时省一次往返）
  if (baiduCookie(params) && !helperAvailable("Baidu2") && !helperAvailable("Baidu")) {
    try { baiduGetUid(params).catch(function () {}); } catch (e) {}
  }

  var candidates = [];
  var usedKeyword = "";
  var scanLimit = candidateScanLimit(params);
  var selectedQp = qpRoute(params.link);
  var searchResult = selectedQp
    ? { candidates: [{ id: "quanpan:" + qpShareKey(selectedQp.shareUrl), type: "url", title: selectedQp.title, link: params.link, _zzKeyword: selectedQp.keyword }], usedKeyword: selectedQp.keyword || selectedQp.title }
    : await searchCandidatesForResource(keywords, params, scanLimit);
  candidates = searchResult.candidates || [];
  usedKeyword = searchResult.usedKeyword || "";

  var out = [];
  var seenSources = {};
  var seenSourceSizes = {};
  var panCounts = {};
  var lastNewCandidateIndex = -1;
  var triedCandidates = Object.create(null);
  var retriedSearch = false;

  // 极速模式：同时预取多个候选（失效链接不再串行排队）；普通模式保持逐个扫描
  var prefetch = fastLoadEnabled(params) ? Math.max(1, ZZ_CANDIDATE_PREFETCH) : 1;
  var inflight = Object.create(null);
  function startCandidate(idx) {
    if (inflight[idx]) return;
    var cand = candidates[idx];
    if (!cand || !cand.link) return;
    var p = zzResolveCandidate(cand, params, prefetch > 1 ? {} : panCounts);
    p.catch(function () {});
    inflight[idx] = p;
  }

  for (var ci = 0; ; ci++) {
    if (ci >= candidates.length) {
      if (out.length || retriedSearch || selectedQp || !shouldKeepPanLine(targetPanType, params)) break;
      retriedSearch = true;
      var retryParams = Object.assign({}, params, {
        _zzResourceRetry: true,
        search_strategy: "full"
      });
      var retry = await searchCandidatesForResource(keywords, retryParams, scanLimit, triedCandidates);
      if (!retry.candidates.length) break;
      candidates = candidates.concat(retry.candidates);
      usedKeyword = retry.usedKeyword || usedKeyword;
    }
    var best = candidates[ci];
    if (!best || !best.link) continue;
    var beforeCandidateCount = out.length;
    triedCandidates[resourceCandidateKey(best)] = true;
    for (var wi = ci; wi < ci + prefetch; wi++) startCandidate(wi);
    var resolvedCandidate;
    try {
      resolvedCandidate = await inflight[ci];
    } catch (e) {
      console.warn("[zhizhen] 跳过无法打开的候选详情", e && e.message || String(e));
      continue;
    }
    delete inflight[ci];
    var detail = resolvedCandidate.detail;
    var sourceKeyword = best._zzKeyword || usedKeyword;
    for (var rj = 0; rj < resolvedCandidate.resolved.length; rj++) {
      var resolved = resolvedCandidate.resolved[rj] || {};
      var panType = resolved.panType || "";
      var sources = resolved.sources || [];
      for (var si = 0; si < sources.length; si++) {
        if ((panCounts[panType] || 0) >= sourceLimitForPan(panType, params)) break;
        sources[si].description = withMediaTagsFirst(sources[si], [
          "搜索词: " + usedKeyword,
          sourceKeyword && sourceKeyword !== usedKeyword ? "命中词: " + sourceKeyword : "",
          "来源: " + (zzOrigin(best.link) || ""),
          "命中: " + (detail.title || best.title || "")
        ]);
        var key = zzSourceKey(sources[si]);
        if (seenSources[key]) continue;
        var sizeKey = sourceSizeDedupeKey(sources[si]);
        if (sizeKey && seenSourceSizes[sizeKey]) continue;
        seenSources[key] = true;
        if (sizeKey) seenSourceSizes[sizeKey] = true;
        panCounts[panType] = (panCounts[panType] || 0) + 1;
        out.push(sources[si]);
      }
    }
    if (out.length > beforeCandidateCount) lastNewCandidateIndex = ci;
    if (panLimitsReached(panCounts, params, targetPanType)) break;
    if (lastNewCandidateIndex >= 0 && (extraAfterHit === 0 || ci > lastNewCandidateIndex) && ci - lastNewCandidateIndex >= extraAfterHit) break;
  }
  return sortSourcesByPan(out, params);
}

var QP_HOST = "https://quanpan.xyz";

var QP_LINK_PREFIX = QP_HOST + "/.forward/item/";

var QP_TOKENS = {};

var QP_TOKEN_PENDING = {};

var QP_PENDING = {};

var QP_DATA_CACHE = {};

var QP_RESULT_TTL = 10 * 60 * 1000;

var QP_RESULT_FALLBACK_TTL = 24 * 60 * 60 * 1000;

var QP_SESSION_DENIED_UNTIL = Object.create(null);

function qpIsForbidden(error) {
  return /\b403\b/.test(String(error && error.message || error));
}

function qpOption(params, key, fallback) {
  var v = params && params[key];
  if (v == null || v === "") v = ZZ_RUNTIME_PARAMS[key];
  return v == null || v === "" ? fallback : v;
}

function qpNormalizeHost(raw) {
  var s = zzText(raw);
  if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    var u = new URL(s);
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    if (u.hostname !== "localhost" && u.hostname.indexOf(".") < 0) return "";
    return u.origin;
  } catch (_) {
    return "";
  }
}

function qpHost(params) {
  var site = zzText(qpOption(params, "qp_site", "quanpan")).toLowerCase();
  if (!site || site === "quanpan" || site === "default") return QP_HOST;
  if (site === "mupou" || site === "333" || site.indexOf("333291") >= 0) return "https://333.333291.xyz";
  if (site === "custom") return qpNormalizeHost(qpOption(params, "qp_custom_site", "")) || QP_HOST;
  return qpNormalizeHost(site) || QP_HOST;
}

function qpFast(params) { return qpOption(params, "search_strategy", "fast") !== "full"; }

function qpHeaders(params, token) {
  var host = qpHost(params);
  var headers = Object.assign({}, ZZ_HEADERS, { Accept: "application/json", Referer: host + "/", Origin: host });
  if (token) headers["X-QP-K"] = token;
  return headers;
}

function qpDecodeBody(resp) {
  var status = Number(resp && (resp.statusCode || resp.status) || 0);
  if (status >= 400) throw new Error("HTTP " + status);
  var body = resp && resp.data;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (_) { throw new Error("全盘返回了非 JSON 数据，请检查站点是否可用"); }
  }
  if (!body || typeof body !== "object") throw new Error("全盘接口响应为空");
  if (body.code != null && Number(body.code) !== 0 && Number(body.code) !== 200) {
    throw new Error("全盘接口错误 " + body.code + ": " + (body.message || body.error || "请求失败"));
  }
  return body;
}

async function qpToken(params, force) {
  var host = qpHost(params);
  var cached = QP_TOKENS[host] || zzStorageGet("qp-public-session:" + host, 900000);
  if (!force && cached && Date.now() < cached.expires - 30000) { QP_TOKENS[host] = cached; return cached.value; }
  if (QP_TOKEN_PENDING[host]) return QP_TOKEN_PENDING[host];
  if (Date.now() < (QP_SESSION_DENIED_UNTIL[host] || 0)) {
    throw new Error("全盘搜索会话接口拒绝访问（HTTP 403）");
  }
  var pending = (async function () {
    var body;
    try {
      var resp = await Widget.http.get(host + "/api/auth/token", { headers: qpHeaders(params), timeout: 8000 });
      body = qpDecodeBody(resp);
    } catch (e) {
      if (qpIsForbidden(e)) {
        QP_SESSION_DENIED_UNTIL[host] = Date.now() + 30000;
        throw new Error("全盘搜索会话接口拒绝访问（HTTP 403）");
      }
      throw new Error("全盘搜索会话请求失败：" + String(e && e.message || e));
    }
    var data = body.data || {};
    if (!data.token) throw new Error("全盘未返回搜索会话凭据");
    QP_TOKENS[host] = { value: String(data.token), expires: Date.now() + (Number(data.ttl_ms) || 900000) };
    zzStorageSet("qp-public-session:" + host, QP_TOKENS[host]);
    return QP_TOKENS[host].value;
  })();
  QP_TOKEN_PENDING[host] = pending;
  try { return await pending; } finally { delete QP_TOKEN_PENDING[host]; }
}

async function qpRequest(path, data, params) {
  for (var attempt = 0; attempt < 2; attempt++) {
    var token = await qpToken(params, attempt === 1);
    try {
      var headers = qpHeaders(params, token);
      var url = qpHost(params) + path;
      var options = { headers: headers, timeout: qpFast(params) || params._zzResourceRetry ? 8000 : 20000 };
      if (data == null) return qpDecodeBody(await Widget.http.get(url, options));
      headers["Content-Type"] = "application/json";
      return qpDecodeBody(await Widget.http.post(url, JSON.stringify(data), options));
    } catch (e) {
      if (attempt === 0 && qpIsForbidden(e)) continue;
      var endpoint = data == null ? "全盘精品库" : "全盘全网搜索";
      throw new Error(endpoint + "请求失败：" + String(e && e.message || e));
    }
  }
}

function qpShareUrl(raw, password) {
  var match = String(raw || "").trim().replace(/&amp;/g, "&").match(/^https?:\/\/pan\.baidu\.com\/(s\/[A-Za-z0-9_-]+|share\/init\?[^\s#]+)(?:[^\s]*)$/i);
  if (!match) return "";
  var url = String(raw).trim().replace(/^http:/i, "https:").replace(/&amp;/g, "&");
  var pwd = zzText(password);
  if (pwd && !/[?&](?:pwd|password)=([^&#]+)/i.test(url)) {
    var hash = url.indexOf("#");
    if (hash >= 0) url = url.slice(0, hash);
    url += (url.indexOf("?") >= 0 ? "&" : "?") + "pwd=" + encodeURIComponent(pwd);
  }
  return url;
}

function qpShareKey(url) {
  var text = String(url);
  var surl = /[?&]surl=([^&#]+)/i.exec(text);
  return /\/share\/init\?/i.test(text) && surl
    ? "https://pan.baidu.com/s/1" + surl[1]
    : text.replace(/[?#].*$/, "");
}

function qpItem(record, keyword, params) {
  var share = qpShareUrl(record.url, record.password);
  if (!share) return null;
  var title = zzText(record.note || record.title || keyword || "百度网盘资源");
  var payload = { v: 1, title: title, shareUrl: share, keyword: keyword, source: qpHost(params) };
  var link = qpHost(params) + "/.forward/item/" + encodeURIComponent(JSON.stringify(payload));
  return { id: "quanpan:" + qpShareKey(share), type: "url", mediaType: "movie", title: title,
    subtitle: "全盘搜索 · 百度网盘", description: title + "\n来源：全盘搜索（百度网盘）", link: link };
}

function qpRoute(link) {
  var s = String(link || "");
  var marker = "/.forward/item/";
  var idx = s.indexOf(marker);
  if (idx < 0) return null;
  var data;
  try { data = JSON.parse(decodeURIComponent(s.slice(idx + marker.length))); }
  catch (_) { throw new Error("全盘资源链接损坏，请重新搜索"); }
  if (!data || !qpShareUrl(data.shareUrl, "")) throw new Error("全盘资源不是有效的百度网盘分享");
  return data;
}

function qpDetail(link) {
  var data = qpRoute(link);
  if (!data) return null;
  return { id: "quanpan:" + qpShareKey(data.shareUrl), type: "url", mediaType: "movie", title: zzText(data.title) || "百度网盘资源",
    subtitle: "全盘搜索 · 百度网盘", description: zzText(data.title) + "\n来源：全盘搜索（百度网盘）", link: link,
    lines: [{ title: zzText(data.title) || "全盘搜索", shareUrl: data.shareUrl, panType: "百度" }] };
}

function qpCacheKey(keyword, params) {
  return "forward-qp-search-v1:" + qpHost(params) + ":" + (qpFast(params) ? "fast" : "full") + ":" + encodeURIComponent(keyword);
}

function qpNormalizeRecords(records, keyword, params) {
  var seen = {};
  var out = [];
  (Array.isArray(records) ? records : []).forEach(function (record) {
    if (!record || typeof record !== "object") return;
    var item = qpItem(record, keyword, params);
    if (!item || seen[item.id]) return;
    seen[item.id] = true;
    out.push(item);
  });
  return out;
}

function qpMergeItems(groups) {
  var out = [], seen = {};
  groups.forEach(function(items) { (items || []).forEach(function(item) {
    if (!item || seen[item.id]) return;
    seen[item.id] = true; out.push(item);
  }); });
  return out;
}

async function qpCurated(keyword, params) {
  var body = await qpRequest("/api/resources?kw=" + encodeURIComponent(keyword), null, params);
  if (!body.data || !Array.isArray(body.data.list)) throw new Error("全盘精品库响应缺少 list");
  return qpNormalizeRecords(body.data.list, keyword, params);
}

async function qpLiveSearch(keyword, params) {
  var body = await qpRequest("/api/search", { kw: keyword, res: "merge", src: "all", cloud_types: ["baidu"] }, params);
  var data = body.data || body;
  if (!data.merged_by_type || typeof data.merged_by_type !== "object") throw new Error("全盘搜索响应缺少 merged_by_type");
  return qpNormalizeRecords(data.merged_by_type.baidu || [], keyword, params);
}

async function qpAllItems(keyword, params) {
  keyword = zzText(keyword);
  if (!keyword) return [];
  var key = qpCacheKey(keyword, params);
  var cached = zzCacheGetWithTtl(QP_DATA_CACHE, key, QP_RESULT_TTL) || zzStorageGet(key, QP_RESULT_TTL);
  // 完整搜索缓存可直接用于快速模式，反向不可复用。
  if (!cached && qpFast(params)) cached = zzStorageGet(qpCacheKey(keyword, Object.assign({}, params, {search_strategy:"full"})), QP_RESULT_TTL);
  if (Array.isArray(cached)) return cached;
  if (QP_PENDING[key]) return QP_PENDING[key];
  var pending = (async function () {
    var out;
    var complete = true;
    if (qpFast(params)) {
      var curated = [];
      try { curated = await qpCurated(keyword, params); }
      catch (e) { console.warn("[quanpan] 精品库暂不可用:", e.message); }
      if (zzSearchItemsLookUseful(curated, params, keyword)) {
        out = curated;
        ;
      } else {
        try { out = qpMergeItems([curated, await qpLiveSearch(keyword, params)]); }
        catch (e) { if (!curated.length) throw e; out = curated; complete = false; }
      }
    } else {
      var replies = await Promise.all([
        qpCurated(keyword, params).then(function(items){return {ok:true,items:items};}).catch(function(e){return {ok:false,items:[],error:e};}),
        qpLiveSearch(keyword, params).then(function(items){return {ok:true,items:items};}).catch(function(e){return {ok:false,items:[],error:e};})
      ]);
      out = qpMergeItems(replies.map(function(r){return r.items;}));
      if (!replies[1].ok && !out.length) throw replies[1].error;
      complete = replies[0].ok && replies[1].ok;
      replies.forEach(function(r){if(!r.ok)console.warn("[quanpan] 部分接口未完成:",r.error.message);});
    }
    if (complete && out.length) { zzCacheSet(QP_DATA_CACHE, key, out); zzStorageSet(key, out); }
    ;
    return out;
  })();
  pending = pending.catch(function (error) {
    if (!qpIsForbidden(error)) throw error;
    var previous = zzStorageGet(key, QP_RESULT_FALLBACK_TTL);
    if ((!previous || !previous.length) && qpFast(params)) {
      previous = zzStorageGet(qpCacheKey(keyword, Object.assign({}, params, { search_strategy: "full" })), QP_RESULT_FALLBACK_TTL);
    }
    if (!Array.isArray(previous) || !previous.length) throw error;
    console.warn("[quanpan] 全盘拒绝访问，使用最近 24 小时内该关键词的缓存结果");
    return previous;
  });
  QP_PENDING[key] = pending;
  try { return await pending; } finally { delete QP_PENDING[key]; }
}

async function zzSearchAll(keyword, params) {
  params = params || {};
  var items = await qpAllItems(keyword, params);
  if (params._zzResourceLoad) return items;
  var pageSize = 20;
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  return items.slice((page - 1) * pageSize, page * pageSize);
}
