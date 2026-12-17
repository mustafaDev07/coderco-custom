const core = require('@actions/core');

try {
  const nameToGreet = core.getInput('who-to-greet');
  core.info(`Hello ${nameToGreet}!`);
  core.setOutput('time', new Date().toTimeString());
} catch (error) {
  core.setFailed(error.message);
}
