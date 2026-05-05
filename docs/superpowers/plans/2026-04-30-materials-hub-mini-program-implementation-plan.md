# 资料中转站小程序 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a first-version native WeChat mini program backed by WeChat Cloud Development so one owner can manage materials and share published detail pages to others.

**Architecture:** The app uses a native mini-program shell for UI, shared pure JavaScript helpers for filtering and validation, and cloud functions for all write operations plus guarded reads. Pages stay thin and delegate searching, formatting, and request payload shaping to focused utility and service modules.

**Tech Stack:** Native WeChat Mini Program, WeChat Cloud Development, Node built-in test runner, plain JavaScript, WXML, WXSS

---

### Task 1: Bootstrap Repository And Mini Program Skeleton

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `README.md`
- Create: `app.js`
- Create: `app.json`
- Create: `app.wxss`
- Create: `sitemap.json`
- Create: `project.config.json`
- Create: `project.private.config.json`
- Create: `miniprogram/pages/index/index.js`
- Create: `miniprogram/pages/index/index.wxml`
- Create: `miniprogram/pages/index/index.wxss`
- Create: `miniprogram/pages/index/index.json`
- Create: `miniprogram/pages/editor/editor.js`
- Create: `miniprogram/pages/editor/editor.wxml`
- Create: `miniprogram/pages/editor/editor.wxss`
- Create: `miniprogram/pages/editor/editor.json`
- Create: `miniprogram/pages/detail/detail.js`
- Create: `miniprogram/pages/detail/detail.wxml`
- Create: `miniprogram/pages/detail/detail.wxss`
- Create: `miniprogram/pages/detail/detail.json`
- Create: `miniprogram/pages/manage/manage.js`
- Create: `miniprogram/pages/manage/manage.wxml`
- Create: `miniprogram/pages/manage/manage.wxss`
- Create: `miniprogram/pages/manage/manage.json`

- [ ] **Step 1: Write the failing bootstrap test**

```js
// tests/bootstrap.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('mini program shell files exist', () => {
  const requiredFiles = [
    'app.js',
    'app.json',
    'app.wxss',
    'project.config.json',
    'miniprogram/pages/index/index.js',
    'miniprogram/pages/editor/editor.js',
    'miniprogram/pages/detail/detail.js',
    'miniprogram/pages/manage/manage.js',
  ];

  requiredFiles.forEach((file) => {
    assert.equal(fs.existsSync(file), true, `${file} should exist`);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- bootstrap.test.js`
Expected: FAIL with missing file assertions because no project files exist yet.

- [ ] **Step 3: Write the minimal bootstrap implementation**

```json
// package.json
{
  "name": "materials-hub-mini-program",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "test": "node --test tests/*.test.js"
  }
}
```

```json
// app.json
{
  "pages": [
    "miniprogram/pages/index/index",
    "miniprogram/pages/editor/editor",
    "miniprogram/pages/detail/detail",
    "miniprogram/pages/manage/manage"
  ],
  "window": {
    "navigationBarTitleText": "资料中转站",
    "navigationBarBackgroundColor": "#f7f4ec",
    "backgroundColor": "#f7f4ec",
    "navigationBarTextStyle": "black"
  },
  "style": "v2",
  "sitemapLocation": "sitemap.json"
}
```

```js
// app.js
App({
  globalData: {
    user: null,
    ready: false,
  },
});
```

```css
/* app.wxss */
page {
  background: #f7f4ec;
  color: #1f1c16;
  font-family: Arial, sans-serif;
}
```

- [ ] **Step 4: Flesh out page placeholders and project metadata**

```json
// project.config.json
{
  "appid": "touristappid",
  "compileType": "miniprogram",
  "miniprogramRoot": ".",
  "setting": {
    "es6": true,
    "minified": true
  }
}
```

```js
// miniprogram/pages/index/index.js
Page({
  data: {
    title: '资料首页'
  }
});
```

```xml
<!-- miniprogram/pages/index/index.wxml -->
<view class="page-shell">
  <text class="page-title">{{title}}</text>
</view>
```

```css
/* miniprogram/pages/index/index.wxss */
.page-shell {
  padding: 32rpx;
}

.page-title {
  font-size: 36rpx;
  font-weight: 600;
}
```

```json
// miniprogram/pages/index/index.json
{
  "navigationBarTitleText": "资料首页"
}
```

```js
// miniprogram/pages/editor/editor.js
Page({
  data: {
    title: '编辑资料'
  }
});
```

```xml
<!-- miniprogram/pages/editor/editor.wxml -->
<view class="page-shell">
  <text class="page-title">{{title}}</text>
</view>
```

```json
// miniprogram/pages/editor/editor.json
{
  "navigationBarTitleText": "编辑资料"
}
```

```js
// miniprogram/pages/detail/detail.js
Page({
  data: {
    title: '资料详情'
  }
});
```

```xml
<!-- miniprogram/pages/detail/detail.wxml -->
<view class="page-shell">
  <text class="page-title">{{title}}</text>
</view>
```

```json
// miniprogram/pages/detail/detail.json
{
  "navigationBarTitleText": "资料详情"
}
```

```js
// miniprogram/pages/manage/manage.js
Page({
  data: {
    title: '管理中心'
  }
});
```

```xml
<!-- miniprogram/pages/manage/manage.wxml -->
<view class="page-shell">
  <text class="page-title">{{title}}</text>
</view>
```

```json
// miniprogram/pages/manage/manage.json
{
  "navigationBarTitleText": "管理中心"
}
```

```css
/* miniprogram/pages/editor/editor.wxss */
.page-shell {
  padding: 32rpx;
}

.page-title {
  font-size: 36rpx;
  font-weight: 600;
}
```

```css
/* miniprogram/pages/detail/detail.wxss */
.page-shell {
  padding: 32rpx;
}

.page-title {
  font-size: 36rpx;
  font-weight: 600;
}
```

```css
/* miniprogram/pages/manage/manage.wxss */
.page-shell {
  padding: 32rpx;
}

.page-title {
  font-size: 36rpx;
  font-weight: 600;
}
```

- [ ] **Step 5: Run tests and commit**

Run: `npm test`
Expected: PASS with `bootstrap.test.js`

Run if git has been initialized: `git add . && git commit -m "chore: bootstrap mini program shell"`

### Task 2: Build Shared Domain Logic And Test It First

**Files:**
- Create: `miniprogram/utils/constants.js`
- Create: `miniprogram/utils/materials.js`
- Create: `miniprogram/utils/validation.js`
- Create: `miniprogram/utils/time.js`
- Create: `tests/materials.test.js`
- Create: `tests/validation.test.js`

- [ ] **Step 1: Write the failing filtering and validation tests**

```js
// tests/materials.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const {
  filterMaterials,
  getMaterialStatusText,
} = require('../miniprogram/utils/materials');

const records = [
  {
    _id: 'm1',
    title: '求职登记表',
    summary: '模板资料',
    content: '适合校招场景',
    categoryId: 'job',
    tagIds: ['template', 'must-read'],
    isPublished: true,
    updatedAt: '2026-04-30T09:00:00.000Z',
  },
  {
    _id: 'm2',
    title: '旅行清单',
    summary: '出发前检查',
    content: '证件和行李',
    categoryId: 'travel',
    tagIds: ['checklist'],
    isPublished: false,
    updatedAt: '2026-04-29T09:00:00.000Z',
  },
];

test('filterMaterials matches keyword across title summary and content', () => {
  const result = filterMaterials(records, { keyword: '校招' });
  assert.deepEqual(result.map((item) => item._id), ['m1']);
});

test('filterMaterials applies AND semantics for tags', () => {
  const result = filterMaterials(records, {
    selectedTagIds: ['template', 'must-read'],
  });
  assert.deepEqual(result.map((item) => item._id), ['m1']);
});

test('getMaterialStatusText reflects publish state', () => {
  assert.equal(getMaterialStatusText(records[0]), '已发布');
  assert.equal(getMaterialStatusText(records[1]), '未发布');
});
```

```js
// tests/validation.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const {
  validateMaterialPayload,
} = require('../miniprogram/utils/validation');

test('validateMaterialPayload rejects missing required fields', () => {
  assert.throws(
    () => validateMaterialPayload({ title: '', categoryId: '', type: '', content: '' }),
    /标题、分类、资料类型和正文为必填项/
  );
});

test('validateMaterialPayload accepts valid text material', () => {
  const payload = validateMaterialPayload({
    title: '入职资料',
    summary: '给新人',
    categoryId: 'onboarding',
    tagIds: ['must-read'],
    type: 'text',
    content: '准备身份证复印件',
    isPublished: true,
  });

  assert.equal(payload.title, '入职资料');
  assert.equal(payload.isPublished, true);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- materials.test.js`
Expected: FAIL because `miniprogram/utils/materials.js` does not exist.

Run: `npm test -- validation.test.js`
Expected: FAIL because `miniprogram/utils/validation.js` does not exist.

- [ ] **Step 3: Write minimal utility implementations**

```js
// miniprogram/utils/constants.js
const MATERIAL_TYPES = ['link', 'text', 'image', 'file_ref'];

module.exports = {
  MATERIAL_TYPES,
};
```

```js
// miniprogram/utils/materials.js
function normalizeText(value) {
  return String(value || '').trim().toLowerCase();
}

function includesKeyword(record, keyword) {
  const target = [record.title, record.summary, record.content].join(' ');
  return normalizeText(target).includes(normalizeText(keyword));
}

function filterMaterials(records, filters = {}) {
  const keyword = filters.keyword || '';
  const categoryId = filters.categoryId || '';
  const selectedTagIds = filters.selectedTagIds || [];

  return [...records]
    .filter((record) => {
      if (keyword && !includesKeyword(record, keyword)) return false;
      if (categoryId && record.categoryId !== categoryId) return false;
      if (selectedTagIds.length > 0) {
        return selectedTagIds.every((tagId) => (record.tagIds || []).includes(tagId));
      }
      return true;
    })
    .sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt));
}

function getMaterialStatusText(record) {
  return record.isPublished ? '已发布' : '未发布';
}

module.exports = {
  filterMaterials,
  getMaterialStatusText,
};
```

```js
// miniprogram/utils/validation.js
const { MATERIAL_TYPES } = require('./constants');

function validateMaterialPayload(input) {
  const payload = {
    title: String(input.title || '').trim(),
    summary: String(input.summary || '').trim(),
    categoryId: String(input.categoryId || '').trim(),
    tagIds: Array.isArray(input.tagIds) ? input.tagIds : [],
    type: String(input.type || '').trim(),
    content: String(input.content || '').trim(),
    coverImage: String(input.coverImage || '').trim(),
    isPublished: Boolean(input.isPublished),
  };

  if (!payload.title || !payload.categoryId || !payload.type || !payload.content) {
    throw new Error('标题、分类、资料类型和正文为必填项');
  }

  if (!MATERIAL_TYPES.includes(payload.type)) {
    throw new Error('资料类型不合法');
  }

  return payload;
}

module.exports = {
  validateMaterialPayload,
};
```

- [ ] **Step 4: Add shared formatting helper**

```js
// miniprogram/utils/time.js
function formatDateTime(input) {
  const date = new Date(input);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  const hours = `${date.getHours()}`.padStart(2, '0');
  const minutes = `${date.getMinutes()}`.padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

module.exports = {
  formatDateTime,
};
```

- [ ] **Step 5: Run tests and commit**

Run: `npm test`
Expected: PASS with `bootstrap.test.js`, `materials.test.js`, and `validation.test.js`

Run if git has been initialized: `git add . && git commit -m "feat: add shared material domain logic"`

### Task 3: Implement Cloud Functions And Client Service Layer

**Files:**
- Create: `cloudfunctions/login/index.js`
- Create: `cloudfunctions/material-upsert/index.js`
- Create: `cloudfunctions/material-delete/index.js`
- Create: `cloudfunctions/material-query/index.js`
- Create: `cloudfunctions/material-detail/index.js`
- Create: `cloudfunctions/category-upsert/index.js`
- Create: `cloudfunctions/category-delete/index.js`
- Create: `cloudfunctions/tag-upsert/index.js`
- Create: `cloudfunctions/tag-delete/index.js`
- Create: `miniprogram/services/cloud.js`
- Create: `miniprogram/services/auth.js`
- Create: `miniprogram/services/material-service.js`
- Create: `miniprogram/services/category-service.js`
- Create: `miniprogram/services/tag-service.js`
- Create: `tests/service-shape.test.js`

- [ ] **Step 1: Write the failing service-shape test**

```js
// tests/service-shape.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const materialService = require('../miniprogram/services/material-service');

test('material service exposes expected methods', () => {
  assert.equal(typeof materialService.queryMaterials, 'function');
  assert.equal(typeof materialService.getMaterialDetail, 'function');
  assert.equal(typeof materialService.upsertMaterial, 'function');
  assert.equal(typeof materialService.deleteMaterial, 'function');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- service-shape.test.js`
Expected: FAIL because `miniprogram/services/material-service.js` does not exist.

- [ ] **Step 3: Implement minimal cloud runtime wrappers**

```js
// miniprogram/services/cloud.js
function callCloud(functionName, data = {}) {
  return wx.cloud.callFunction({
    name: functionName,
    data,
  }).then((response) => response.result);
}

module.exports = {
  callCloud,
};
```

```js
// miniprogram/services/auth.js
const { callCloud } = require('./cloud');

function login() {
  return callCloud('login');
}

module.exports = {
  login,
};
```

```js
// miniprogram/services/material-service.js
const { callCloud } = require('./cloud');

function queryMaterials(filters) {
  return callCloud('material-query', filters);
}

function getMaterialDetail(id) {
  return callCloud('material-detail', { id });
}

function upsertMaterial(payload) {
  return callCloud('material-upsert', payload);
}

function deleteMaterial(id) {
  return callCloud('material-delete', { id });
}

module.exports = {
  queryMaterials,
  getMaterialDetail,
  upsertMaterial,
  deleteMaterial,
};
```

```js
// miniprogram/services/category-service.js
const { callCloud } = require('./cloud');

function listCategories() {
  return callCloud('material-query', {});
}

function upsertCategory(payload) {
  return callCloud('category-upsert', payload);
}

function deleteCategory(id) {
  return callCloud('category-delete', { id });
}

module.exports = {
  listCategories,
  upsertCategory,
  deleteCategory,
};
```

```js
// miniprogram/services/tag-service.js
const { callCloud } = require('./cloud');

function listTags() {
  return callCloud('material-query', {});
}

function upsertTag(payload) {
  return callCloud('tag-upsert', payload);
}

function deleteTag(id) {
  return callCloud('tag-delete', { id });
}

module.exports = {
  listTags,
  upsertTag,
  deleteTag,
};
```

- [ ] **Step 4: Implement cloud functions with owner guard**

```js
// cloudfunctions/login/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async () => {
  const wxContext = cloud.getWXContext();
  return {
    openId: wxContext.OPENID,
  };
};
```

```js
// cloudfunctions/material-upsert/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const now = new Date().toISOString();
  const payload = {
    title: event.title,
    summary: event.summary,
    categoryId: event.categoryId,
    tagIds: event.tagIds || [],
    type: event.type,
    content: event.content,
    coverImage: event.coverImage || '',
    isPublished: Boolean(event.isPublished),
    ownerOpenId: OPENID,
    updatedAt: now,
  };

  if (event.id) {
    await db.collection('materials').doc(event.id).update({ data: payload });
    return { id: event.id };
  }

  const result = await db.collection('materials').add({
    data: {
      ...payload,
      createdAt: now,
    },
  });
  return { id: result._id };
};
```

```js
// cloudfunctions/material-delete/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const record = await db.collection('materials').doc(event.id).get();

  if (!record.data || record.data.ownerOpenId !== OPENID) {
    throw new Error('无权删除该资料');
  }

  await db.collection('materials').doc(event.id).remove();
  return { success: true };
};
```

```js
// cloudfunctions/material-query/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async () => {
  const { OPENID } = cloud.getWXContext();
  const [materials, categories, tags] = await Promise.all([
    db.collection('materials').where({ ownerOpenId: OPENID }).get(),
    db.collection('categories').where({ ownerOpenId: OPENID }).get(),
    db.collection('tags').where({ ownerOpenId: OPENID }).get(),
  ]);

  return {
    materials: materials.data || [],
    categories: categories.data || [],
    tags: tags.data || [],
  };
};
```

```js
// cloudfunctions/material-detail/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const result = await db.collection('materials').doc(event.id).get();
  const material = result.data;

  if (!material) {
    return { material: null };
  }

  if (!material.isPublished && material.ownerOpenId !== OPENID) {
    return { material: null };
  }

  return { material };
};
```

```js
// cloudfunctions/category-upsert/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const now = new Date().toISOString();
  const payload = {
    name: event.name,
    sort: Number(event.sort || 0),
    ownerOpenId: OPENID,
    updatedAt: now,
  };

  if (event.id) {
    await db.collection('categories').doc(event.id).update({ data: payload });
    return { id: event.id };
  }

  const result = await db.collection('categories').add({
    data: {
      ...payload,
      createdAt: now,
    },
  });
  return { id: result._id };
};
```

```js
// cloudfunctions/category-delete/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const inUse = await db.collection('materials').where({
    ownerOpenId: OPENID,
    categoryId: event.id,
  }).count();

  if (inUse.total > 0) {
    throw new Error('请先清空该分类下的资料');
  }

  await db.collection('categories').doc(event.id).remove();
  return { success: true };
};
```

```js
// cloudfunctions/tag-upsert/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const now = new Date().toISOString();
  const payload = {
    name: event.name,
    sort: Number(event.sort || 0),
    ownerOpenId: OPENID,
    updatedAt: now,
  };

  if (event.id) {
    await db.collection('tags').doc(event.id).update({ data: payload });
    return { id: event.id };
  }

  const result = await db.collection('tags').add({
    data: {
      ...payload,
      createdAt: now,
    },
  });
  return { id: result._id };
};
```

```js
// cloudfunctions/tag-delete/index.js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const materials = await db.collection('materials').where({
    ownerOpenId: OPENID,
  }).get();

  await Promise.all((materials.data || []).map((item) => {
    const nextTagIds = (item.tagIds || []).filter((tagId) => tagId !== event.id);
    return db.collection('materials').doc(item._id).update({
      data: {
        tagIds: nextTagIds,
        updatedAt: new Date().toISOString(),
      },
    });
  }));

  await db.collection('tags').doc(event.id).remove();
  return { success: true };
};
```

- [ ] **Step 5: Run tests and commit**

Run: `npm test`
Expected: PASS including `service-shape.test.js`

Manual check in WeChat DevTools after deploying cloud functions: call `login` and verify the returned object contains `openId`.

Run if git has been initialized: `git add . && git commit -m "feat: add cloud functions and service layer"`

### Task 4: Build Reusable Components And The Material List Experience

**Files:**
- Create: `miniprogram/components/material-card/index.js`
- Create: `miniprogram/components/material-card/index.wxml`
- Create: `miniprogram/components/material-card/index.wxss`
- Create: `miniprogram/components/material-card/index.json`
- Create: `miniprogram/components/filter-bar/index.js`
- Create: `miniprogram/components/filter-bar/index.wxml`
- Create: `miniprogram/components/filter-bar/index.wxss`
- Create: `miniprogram/components/filter-bar/index.json`
- Create: `miniprogram/components/empty-state/index.js`
- Create: `miniprogram/components/empty-state/index.wxml`
- Create: `miniprogram/components/empty-state/index.wxss`
- Create: `miniprogram/components/empty-state/index.json`
- Modify: `miniprogram/pages/index/index.js`
- Modify: `miniprogram/pages/index/index.wxml`
- Modify: `miniprogram/pages/index/index.wxss`
- Modify: `miniprogram/pages/index/index.json`

- [ ] **Step 1: Write the failing list-behavior test**

```js
// tests/materials.test.js
test('filterMaterials sorts by updatedAt descending', () => {
  const result = filterMaterials(records, {});
  assert.deepEqual(result.map((item) => item._id), ['m1', 'm2']);
});
```

- [ ] **Step 2: Run test to verify the behavior is covered**

Run: `npm test -- materials.test.js`
Expected: PASS if the helper already sorts correctly. If it fails, fix the helper before wiring UI.

- [ ] **Step 3: Implement the reusable display components**

```js
// miniprogram/components/material-card/index.js
Component({
  properties: {
    material: {
      type: Object,
      value: {},
    },
  },
  methods: {
    handleTap() {
      this.triggerEvent('tap', { id: this.properties.material._id });
    },
  },
});
```

```xml
<!-- miniprogram/components/material-card/index.wxml -->
<view class="card" bindtap="handleTap">
  <view class="card-top">
    <text class="card-title">{{material.title}}</text>
    <text class="card-status">{{material.statusText}}</text>
  </view>
  <text class="card-summary">{{material.summary}}</text>
  <view class="card-meta">
    <text>{{material.categoryName}}</text>
    <text>{{material.updatedAtText}}</text>
  </view>
</view>
```

```js
// miniprogram/components/filter-bar/index.js
Component({
  properties: {
    categories: Array,
    tags: Array,
    selectedCategoryId: String,
    selectedTagIds: Array,
  },
  methods: {
    onCategoryTap(event) {
      this.triggerEvent('categorychange', { id: event.currentTarget.dataset.id || '' });
    },
    onTagTap(event) {
      this.triggerEvent('tagchange', { id: event.currentTarget.dataset.id });
    },
  },
});
```

- [ ] **Step 4: Wire the home page to services and components**

```js
// miniprogram/pages/index/index.js
const materialService = require('../../services/material-service');
const { filterMaterials, getMaterialStatusText } = require('../../utils/materials');
const { formatDateTime } = require('../../utils/time');

Page({
  data: {
    keyword: '',
    selectedCategoryId: '',
    selectedTagIds: [],
    materials: [],
    categories: [],
    tags: [],
    loading: false,
  },

  async onShow() {
    await this.loadPageData();
  },

  async loadPageData() {
    this.setData({ loading: true });
    const result = await materialService.queryMaterials({
      keyword: this.data.keyword,
      categoryId: this.data.selectedCategoryId,
      selectedTagIds: this.data.selectedTagIds,
    });

    const materials = filterMaterials(result.materials || [], {
      keyword: this.data.keyword,
      categoryId: this.data.selectedCategoryId,
      selectedTagIds: this.data.selectedTagIds,
    }).map((item) => ({
      ...item,
      statusText: getMaterialStatusText(item),
      updatedAtText: formatDateTime(item.updatedAt),
    }));

    this.setData({
      materials,
      categories: result.categories || [],
      tags: result.tags || [],
      loading: false,
    });
  },
});
```

```json
// miniprogram/pages/index/index.json
{
  "navigationBarTitleText": "资料首页",
  "usingComponents": {
    "material-card": "/miniprogram/components/material-card/index",
    "filter-bar": "/miniprogram/components/filter-bar/index",
    "empty-state": "/miniprogram/components/empty-state/index"
  }
}
```

- [ ] **Step 5: Verify and commit**

Run: `npm test`
Expected: PASS

Manual check in WeChat DevTools:
- Home page loads
- Search input updates list
- Category filter works
- Tag multi-select uses AND semantics
- Empty state appears when no results exist

Run if git has been initialized: `git add . && git commit -m "feat: add materials list experience"`

### Task 5: Implement Editor, Detail, And Management Flows

**Files:**
- Modify: `miniprogram/pages/editor/editor.js`
- Modify: `miniprogram/pages/editor/editor.wxml`
- Modify: `miniprogram/pages/editor/editor.wxss`
- Modify: `miniprogram/pages/detail/detail.js`
- Modify: `miniprogram/pages/detail/detail.wxml`
- Modify: `miniprogram/pages/detail/detail.wxss`
- Modify: `miniprogram/pages/manage/manage.js`
- Modify: `miniprogram/pages/manage/manage.wxml`
- Modify: `miniprogram/pages/manage/manage.wxss`
- Modify: `app.js`
- Create: `tests/detail-access.test.js`

- [ ] **Step 1: Write the failing detail access test**

```js
// tests/detail-access.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { canViewMaterial } = require('../miniprogram/utils/materials');

test('owner can view unpublished material', () => {
  assert.equal(
    canViewMaterial({ isPublished: false, ownerOpenId: 'owner-1' }, 'owner-1'),
    true
  );
});

test('visitor cannot view unpublished material', () => {
  assert.equal(
    canViewMaterial({ isPublished: false, ownerOpenId: 'owner-1' }, 'guest-1'),
    false
  );
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- detail-access.test.js`
Expected: FAIL because `canViewMaterial` has not been added yet.

- [ ] **Step 3: Extend shared logic and wire the editor**

```js
// miniprogram/utils/materials.js
function canViewMaterial(record, currentOpenId) {
  return Boolean(record.isPublished || record.ownerOpenId === currentOpenId);
}

module.exports = {
  filterMaterials,
  getMaterialStatusText,
  canViewMaterial,
};
```

```js
// miniprogram/pages/editor/editor.js
const materialService = require('../../services/material-service');
const { validateMaterialPayload } = require('../../utils/validation');

Page({
  data: {
    form: {
      title: '',
      summary: '',
      categoryId: '',
      tagIds: [],
      type: 'text',
      content: '',
      coverImage: '',
      isPublished: false,
    },
  },

  async handleSubmit() {
    try {
      const payload = validateMaterialPayload(this.data.form);
      await materialService.upsertMaterial(payload);
      wx.showToast({ title: '保存成功', icon: 'success' });
      wx.navigateBack();
    } catch (error) {
      wx.showToast({ title: error.message, icon: 'none' });
    }
  },
});
```

- [ ] **Step 4: Build detail and manage page flows**

```js
// miniprogram/pages/detail/detail.js
const materialService = require('../../services/material-service');
const { canViewMaterial } = require('../../utils/materials');
const { formatDateTime } = require('../../utils/time');

Page({
  data: {
    material: null,
    notFound: false,
    isOwner: false,
  },

  async onLoad(query) {
    const app = getApp();
    const result = await materialService.getMaterialDetail(query.id);
    const material = result.material;

    if (!material || !canViewMaterial(material, app.globalData.user?.openId || '')) {
      this.setData({ notFound: true });
      return;
    }

    this.setData({
      material: {
        ...material,
        updatedAtText: formatDateTime(material.updatedAt),
      },
      isOwner: material.ownerOpenId === app.globalData.user?.openId,
    });
  },

  onShareAppMessage() {
    if (!this.data.material || !this.data.material.isPublished) {
      return {
        title: '资料暂不可分享',
      };
    }

    return {
      title: this.data.material.title,
      path: `/miniprogram/pages/detail/detail?id=${this.data.material._id}`,
    };
  },
});
```

```js
// miniprogram/pages/manage/manage.js
const categoryService = require('../../services/category-service');
const tagService = require('../../services/tag-service');

Page({
  data: {
    categories: [],
    tags: [],
  },

  async onShow() {
    const [categories, tags] = await Promise.all([
      categoryService.listCategories(),
      tagService.listTags(),
    ]);

    this.setData({
      categories: categories.items || [],
      tags: tags.items || [],
    });
  },
});
```

```xml
<!-- miniprogram/pages/editor/editor.wxml -->
<view class="page-shell">
  <input class="field" placeholder="标题" value="{{form.title}}" data-field="title" bindinput="handleInput" />
  <textarea class="field textarea" placeholder="简介" value="{{form.summary}}" data-field="summary" bindinput="handleInput" />
  <picker mode="selector" range="{{categories}}" range-key="name" bindchange="handleCategoryChange">
    <view class="field picker">{{selectedCategoryName || '选择分类'}}</view>
  </picker>
  <picker mode="selector" range="{{typeOptions}}" range-key="label" bindchange="handleTypeChange">
    <view class="field picker">{{selectedTypeLabel || '选择资料类型'}}</view>
  </picker>
  <textarea class="field textarea content" placeholder="正文内容" value="{{form.content}}" data-field="content" bindinput="handleInput" />
  <switch checked="{{form.isPublished}}" bindchange="handlePublishChange" />
  <button class="primary-button" bindtap="handleSubmit">保存资料</button>
  <button wx:if="{{form.id}}" class="danger-button" bindtap="handleDelete">删除资料</button>
</view>
```

```xml
<!-- miniprogram/pages/detail/detail.wxml -->
<view wx:if="{{notFound}}" class="page-shell">
  <text class="empty-title">资料已下线</text>
  <text class="empty-copy">当前资料不存在、未发布，或你没有访问权限。</text>
</view>
<view wx:elif="{{material}}" class="page-shell">
  <text class="detail-title">{{material.title}}</text>
  <text class="detail-summary">{{material.summary}}</text>
  <text class="detail-meta">更新于 {{material.updatedAtText}}</text>
  <text class="detail-content">{{material.content}}</text>
  <button wx:if="{{isOwner}}" class="primary-button" bindtap="handleEdit">编辑资料</button>
  <button wx:if="{{material.isPublished}}" open-type="share" class="secondary-button">分享资料</button>
</view>
```

```xml
<!-- miniprogram/pages/manage/manage.wxml -->
<view class="page-shell">
  <view class="manage-section">
    <text class="section-title">分类管理</text>
    <button size="mini" bindtap="handleAddCategory">新增分类</button>
    <block wx:for="{{categories}}" wx:key="_id">
      <view class="row">
        <text>{{item.name}}</text>
        <button size="mini" data-id="{{item._id}}" bindtap="handleDeleteCategory">删除</button>
      </view>
    </block>
  </view>
  <view class="manage-section">
    <text class="section-title">标签管理</text>
    <button size="mini" bindtap="handleAddTag">新增标签</button>
    <block wx:for="{{tags}}" wx:key="_id">
      <view class="row">
        <text>{{item.name}}</text>
        <button size="mini" data-id="{{item._id}}" bindtap="handleDeleteTag">删除</button>
      </view>
    </block>
  </view>
</view>
```

```css
/* miniprogram/pages/editor/editor.wxss */
.field {
  margin-bottom: 24rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  background: #fffdf7;
}

.textarea {
  min-height: 160rpx;
}

.content {
  min-height: 320rpx;
}

.primary-button {
  margin-top: 24rpx;
  background: #c97932;
  color: #fff;
}

.danger-button {
  margin-top: 16rpx;
  background: #efe4db;
  color: #8b3a2f;
}
```

```css
/* miniprogram/pages/detail/detail.wxss */
.detail-title {
  display: block;
  font-size: 40rpx;
  font-weight: 700;
  margin-bottom: 16rpx;
}

.detail-summary,
.detail-meta,
.detail-content,
.empty-title,
.empty-copy {
  display: block;
  margin-bottom: 16rpx;
}
```

```css
/* miniprogram/pages/manage/manage.wxss */
.manage-section {
  margin-bottom: 40rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  background: #fffdf7;
}

.section-title {
  display: block;
  margin-bottom: 16rpx;
  font-size: 30rpx;
  font-weight: 600;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx 0;
}
```

- [ ] **Step 5: Verify and commit**

Run: `npm test`
Expected: PASS including `detail-access.test.js`

Manual check in WeChat DevTools:
- Create a material
- Edit the material
- Publish the material
- Open detail page
- Trigger share from detail page
- Confirm unpublished materials show offline state for non-owner access
- Add and remove categories and tags from manage page

Run if git has been initialized: `git add . && git commit -m "feat: add editor detail and management flows"`

### Task 6: Finish Polishing, Error States, And Local Run Documentation

**Files:**
- Modify: `README.md`
- Modify: `app.js`
- Modify: `miniprogram/pages/index/index.js`
- Modify: `miniprogram/pages/editor/editor.js`
- Modify: `miniprogram/pages/detail/detail.js`
- Modify: `miniprogram/pages/manage/manage.js`
- Create: `docs/deploy-wechat-cloud.md`

- [ ] **Step 1: Write the failing smoke test for docs**

```js
// tests/bootstrap.test.js
test('README documents how to open the mini program project', () => {
  const fs = require('node:fs');
  const content = fs.readFileSync('README.md', 'utf8');
  assert.match(content, /微信开发者工具/);
  assert.match(content, /云函数/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- bootstrap.test.js`
Expected: FAIL until `README.md` contains the required setup instructions.

- [ ] **Step 3: Add user bootstrap, loading, and error handling polish**

```js
// app.js
const { login } = require('./miniprogram/services/auth');

App({
  globalData: {
    user: null,
    ready: false,
  },

  async onLaunch() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 以上基础库以支持云能力');
      return;
    }

    wx.cloud.init({ traceUser: true });

    try {
      const user = await login();
      this.globalData.user = user;
      this.globalData.ready = true;
    } catch (error) {
      console.error('登录失败', error);
    }
  },
});
```

```js
// miniprogram/pages/index/index.js
async onShow() {
  const app = getApp();
  if (!app.globalData.ready) return;

  try {
    await this.loadPageData();
  } catch (error) {
    wx.showToast({ title: '网络异常，请稍后重试', icon: 'none' });
  }
}
```

```js
// miniprogram/pages/editor/editor.js
async handleDelete() {
  try {
    await materialService.deleteMaterial(this.data.form.id);
    wx.showToast({ title: '删除成功', icon: 'success' });
    wx.navigateBack();
  } catch (error) {
    wx.showToast({ title: '网络异常，请稍后重试', icon: 'none' });
  }
}
```

```js
// miniprogram/pages/detail/detail.js
async onLoad(query) {
  const app = getApp();
  if (!app.globalData.ready) return;

  try {
    const result = await materialService.getMaterialDetail(query.id);
    const material = result.material;
    if (!material || !canViewMaterial(material, app.globalData.user?.openId || '')) {
      this.setData({ notFound: true });
      return;
    }

    this.setData({
      material: {
        ...material,
        updatedAtText: formatDateTime(material.updatedAt),
      },
      isOwner: material.ownerOpenId === app.globalData.user?.openId,
    });
  } catch (error) {
    wx.showToast({ title: '网络异常，请稍后重试', icon: 'none' });
  }
}
```

```js
// miniprogram/pages/manage/manage.js
async onShow() {
  try {
    const [categories, tags] = await Promise.all([
      categoryService.listCategories(),
      tagService.listTags(),
    ]);

    this.setData({
      categories: categories.categories || [],
      tags: tags.tags || [],
    });
  } catch (error) {
    wx.showToast({ title: '网络异常，请稍后重试', icon: 'none' });
  }
}
```

- [ ] **Step 4: Document local run and cloud deployment**

```md
<!-- README.md -->
## 本地运行

1. 使用微信开发者工具导入项目根目录。
2. 将 `project.config.json` 中的 `appid` 替换为你的小程序 AppID。
3. 开通云开发环境并记录环境 ID。
4. 在微信开发者工具中上传并部署 `cloudfunctions/` 下的全部云函数。
5. 创建 `materials`、`categories`、`tags` 三个集合。

## 测试

运行 `npm test`

## 注意事项

- 个人主体首版按个人资料整理工具申报。
- 未发布资料不应对访客可见。
```

```md
<!-- docs/deploy-wechat-cloud.md -->
# 微信云开发部署说明

## 1. 创建云环境

1. 在微信开发者工具中打开项目。
2. 点击“云开发”并创建环境。
3. 记录环境 ID，并确保当前项目绑定到该环境。

## 2. 初始化数据库集合

创建以下集合：

- `materials`
- `categories`
- `tags`

## 3. 部署云函数

按以下顺序上传并部署：

1. `login`
2. `material-query`
3. `material-detail`
4. `material-upsert`
5. `material-delete`
6. `category-upsert`
7. `category-delete`
8. `tag-upsert`
9. `tag-delete`

## 4. 上线前检查

- 已发布资料可以正常分享
- 未发布资料对访客不可见
- 分类和标签管理仅 owner 可用
- 删除标签后，资料中的旧标签引用已清理

## 5. 个人主体送审口径

- 产品描述使用“个人资料整理与转发工具”
- 不出现交易、会员、社群运营等文案
- 预览图和提审视频展示真实可用页面，不保留空入口
```

- [ ] **Step 5: Run full verification and commit**

Run: `npm test`
Expected: PASS

Manual verification checklist in WeChat DevTools:
- app starts with cloud initialization
- owner can manage records
- visitor share path opens published detail
- unpublished detail path is blocked
- empty and error states are readable

Run if git has been initialized: `git add . && git commit -m "docs: add setup and deployment guidance"`
