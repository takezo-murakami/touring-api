#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { TouringApiStack } from '../lib/touring-api-stack';
import { loadLocalEnv } from '../src/local/env';
import { instagramSettingsFromEnv } from '../src/instagram-login';

loadLocalEnv();
if (!instagramSettingsFromEnv()) {
  throw new Error('Instagram ログインの環境変数が無いため、デプロイするとログインが止まります。.env の META_APP_ID、META_APP_SECRET、META_CONFIG_ID、INSTAGRAM_REDIRECT_URI を確認してください。');
}

const app = new cdk.App();
const stage = app.node.tryGetContext('stage') ?? 'dev';

new TouringApiStack(app, `TouringApi-${stage}`, {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'ap-northeast-1',
  },
  description: 'Cognito, DynamoDB, the photo bucket, and the HTTP API.',
  tags: {
    Project: 'touring-app',
    Stage: String(stage),
  },
});
