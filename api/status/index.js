module.exports = async function (context, req) {
  context.log('The Open Source CISO API probe invoked from: ' + (req.headers['x-forwarded-for'] || 'local'));

  context.res = {
    status: 200,
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      status: 'online',
      brand: 'The Open Source CISO',
      motto: 'Securing Your Digital World',
      domain: 'www.opensourceciso.com',
      advisoryPillars: [
        'Cybersecurity Strategy',
        'Cyber Risk Management',
        'Incident Response & Readiness',
        'Security Operations',
        'Cybersecurity Awareness and Training',
        'Vendor and Third-Party Risk Management',
        'Reporting and Metrics'
      ],
      cloudArchitecture: {
        hosting: 'Azure Static Web Apps',
        cdn: 'Microsoft Anycast Global Edge',
        serverlessRuntime: 'Azure Functions v4 (Node.js)',
        cicd: 'GitHub Actions Automated Pipeline',
        zeroCorsProxy: true
      },
      timestamp: new Date().toISOString()
    }
  };
};
