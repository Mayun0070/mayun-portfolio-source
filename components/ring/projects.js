// Display order around the ring. The first cover is the opening card.
export const PROJECTS = [
  {"file": "mayun/01.webp", "name": "饮品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/02.webp", "name": "跨境产品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/03.webp", "name": "跨境产品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/04.webp", "name": "礼品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/05.webp", "name": "视觉图片设计", "type": "视觉图片设计", "year": ""},
  {"file": "mayun/06.webp", "name": "食品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/07.webp", "name": "食品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/08.webp", "name": "节日包装", "type": "包装设计", "year": ""},
  {"file": "mayun/09.webp", "name": "AIGC设计图", "type": "AIGC设计图", "year": ""},
  {"file": "mayun/10.webp", "name": "饮品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/11.webp", "name": "礼品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/12.webp", "name": "跨境产品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/13.webp", "name": "礼品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/14.webp", "name": "视觉图片设计", "type": "视觉图片设计", "year": ""},
  {"file": "mayun/15.webp", "name": "视觉图片设计", "type": "视觉图片设计", "year": ""},
  {"file": "mayun/16.webp", "name": "食品包装", "type": "包装设计", "year": ""},
  {"file": "mayun/17.webp", "name": "节日包装", "type": "包装设计", "year": ""},
  {"file": "mayun/18.webp", "name": "AIGC设计图", "type": "AIGC设计图", "year": ""},
];

export const IMAGE_FILES = PROJECTS.map((project) => project.file.replace("mayun/", "mayun/covers/"));
export const PROJECT_CATEGORIES = [...new Set(PROJECTS.map((project) => project.name))];
