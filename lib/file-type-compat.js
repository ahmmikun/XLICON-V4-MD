'use strict';

// Preserve the async CommonJS API used by the existing application.
async function fromBuffer(buffer) {
  const { fileTypeFromBuffer } = await import('file-type');
  return fileTypeFromBuffer(buffer);
}

module.exports = { fromBuffer };
