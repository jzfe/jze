import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
let helpers = require('../script.js');

if (typeof helpers?.validateInquiryForm !== 'function') {
  const scriptPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../script.js');
  const code = fs.readFileSync(scriptPath, 'utf8');
  const cjsModule = { exports: {} };
  vm.runInNewContext(
    code,
    {
      module: cjsModule,
      exports: cjsModule.exports,
      console,
      setTimeout,
      clearTimeout,
      URL,
    },
    { filename: scriptPath }
  );
  helpers = cjsModule.exports;
}

const {
  validateInquiryForm,
  formatInquiryBrief,
  isSupportedNdaFile,
  getNdaBadgeLabel,
  getNdaTypeSpec,
} = helpers;

test('NDA is optional by default when ndaActive is false', () => {
  const res = validateInquiryForm({
    channel: '@wisp',
    videoTitle: '100 Days Hardcore',
    description: 'Cinematic boss battle thumbnail concept in snow biome.',
    ndaActive: false,
    hasNdaFile: false,
  });
  assert.equal(res.valid, true);
  assert.equal(res.errors.nda, undefined);

  const brief = formatInquiryBrief({
    inquiryMode: 'thumbnails',
    packageId: 'retainer',
    retainerCadence: 'Weekly (4 thumbnails / mo)',
    budget: 250,
    paymentMethod: 'Wise',
    paymentTerms: 'Full Upfront',
    channel: '@wisp',
    videoTitle: '100 Days Hardcore',
    description: 'Cinematic boss battle concept.',
    attachmentNames: [],
    attachmentUrls: [],
    ndaActive: false,
  });
  assert.equal(brief.includes('**NDA:**'), false);
});

test('NDA document becomes required once NDA toggle is turned on', () => {
  const invalid = validateInquiryForm({
    channel: '@wisp',
    videoTitle: '100 Days Hardcore',
    description: 'Cinematic boss battle thumbnail concept in snow biome.',
    ndaActive: true,
    hasNdaFile: false,
  });
  assert.equal(invalid.valid, false);
  assert.match(invalid.errors.nda, /upload your NDA document/i);

  const valid = validateInquiryForm({
    channel: '@wisp',
    videoTitle: '100 Days Hardcore',
    description: 'Cinematic boss battle thumbnail concept in snow biome.',
    ndaActive: true,
    hasNdaFile: true,
  });
  assert.equal(valid.valid, true);
});

test('formatInquiryBrief includes selected NDA type and uploaded document URL or DM fallback', () => {
  const embargoBrief = formatInquiryBrief({
    inquiryMode: 'thumbnails',
    packageId: 'retainer',
    retainerCadence: 'Twice Weekly (8 thumbnails / mo)',
    budget: 400,
    paymentMethod: 'Wise',
    paymentTerms: 'Full Upfront',
    channel: '@neokgmc',
    videoTitle: 'Secret SMP Finale',
    description: 'Top-secret event finale thumbnail.',
    attachmentNames: [],
    attachmentUrls: [],
    ndaActive: true,
    ndaType: 'embargo',
    ndaFileName: 'creator-embargo.pdf',
    ndaFileUrl: 'https://tempfile.org/abc123/download',
  });
  assert.match(embargoBrief, /\*\*NDA:\*\* Required \(Confidential Until Release/);
  assert.match(embargoBrief, /\*\*NDA Document \(creator-embargo\.pdf\):\*\*\nhttps:\/\/tempfile\.org\/abc123\/download/);

  const strictEditsBrief = formatInquiryBrief({
    inquiryMode: 'edits',
    editFormat: 'Long-Form',
    packageId: 'single',
    budget: 350,
    paymentMethod: 'Remitly',
    paymentTerms: '50% Upfront',
    turnaround: 'Standard (5–7 days)',
    channel: '@whoisweirdguy',
    videoTitle: 'Sponsored Mystery Project',
    description: 'Full 18-minute narrative edit.',
    attachmentNames: [],
    attachmentUrls: [],
    ndaActive: true,
    ndaType: 'strict',
    ndaFileName: 'strict-mutual-nda.docx',
    ndaFileUrl: '',
  });
  assert.match(strictEditsBrief, /\*\*NDA:\*\* Required \(Strict NDA/);
  assert.match(strictEditsBrief, /\*\*NDA Document:\*\* strict-mutual-nda\.docx \(attach in DM\)/);
});

test('isSupportedNdaFile and getNdaBadgeLabel validate document formats', () => {
  assert.equal(isSupportedNdaFile('agreement.pdf', 'application/pdf'), true);
  assert.equal(
    isSupportedNdaFile(
      'contract.docx',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ),
    true
  );
  assert.equal(isSupportedNdaFile('terms.txt', 'text/plain'), true);
  assert.equal(isSupportedNdaFile('scan.webp', 'image/webp'), true);
  assert.equal(isSupportedNdaFile('malware.exe', 'application/x-msdownload'), false);
  assert.equal(getNdaBadgeLabel('agreement.pdf'), 'PDF');
  assert.equal(getNdaBadgeLabel('contract.docx'), 'DOCX');
  assert.equal(getNdaBadgeLabel('scan.png'), 'IMG');
  assert.equal(getNdaTypeSpec('strict').label, 'Strict NDA');
});
