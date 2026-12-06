import assert from 'node:assert/strict';
import test from 'node:test';
import { google } from 'googleapis';
import { GoogleSheetsService } from '../src/sheets.ts';

test('休会案内は永久会員とエントリープランを除くアクティブな生徒に送る', async (t) => {
  const values = [
    ['', '対象', 'スタンダードプラン', 'アクティブ'],
    ['', 'エントリー', 'エントリープラン', 'アクティブ'],
    ['', '永久', '永久会員', 'アクティブ'],
    ['', '休会中', 'スタンダードプラン', '休会'],
  ];
  t.mock.method(google, 'sheets', () => ({
    spreadsheets: {
      values: { get: async () => ({ data: { values } }) },
    },
  }));

  const service = new GoogleSheetsService({});
  const students = await service.getStudentData('test-spreadsheet', 'test-sheet');

  assert.deepEqual(students.map(({ name }) => name), ['対象']);
});
