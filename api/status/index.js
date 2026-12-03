module.exports = async function (context, req) {
  context.log('Status endpoint invoked from: ' + (req.headers['x-forwarded-for'] || 'local'));

  context.res = {
    status: 200,
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      status: 'online',
      message: 'Hello from Azure Static Web Apps Serverless Backend!',
      platform: 'Azure Functions v4 (Node.js)',
      timestamp: new Date().toISOString(),
      method: req.method,
      architecture: {
        service: 'Azure Static Web Apps',
        apiType: 'Managed Serverless Function',
        endpoint: '/api/status',
        corsPolicy: 'Same-Origin / Zero-CORS Required'
      }
    }
  };
};
