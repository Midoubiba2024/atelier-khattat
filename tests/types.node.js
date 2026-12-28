'use strict';
// Même compilateur local et configuration que « npm run types ».
const { spawnSync } = require('child_process');
const result = spawnSync(process.execPath, [require.resolve('typescript/bin/tsc'), '--noEmit'], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
