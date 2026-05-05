const test = require('node:test');
const assert = require('node:assert/strict');
const { createReadyController } = require('../miniprogram/utils/ready-controller');

test('createReadyController resolves waiting consumers after ready', async () => {
  const controller = createReadyController();
  const waiting = controller.wait();

  controller.markReady({ openId: 'owner-1' });

  const result = await waiting;
  assert.deepEqual(result, { openId: 'owner-1' });
});

test('createReadyController resolves immediately after ready state is set', async () => {
  const controller = createReadyController();
  controller.markReady({ openId: 'owner-2' });

  const result = await controller.wait();
  assert.deepEqual(result, { openId: 'owner-2' });
});

test('createReadyController rejects waiting consumers after failure', async () => {
  const controller = createReadyController();
  const waiting = controller.wait();

  controller.markFailed(new Error('cloud login failed'));

  await assert.rejects(waiting, /cloud login failed/);
});
