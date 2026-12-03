module.exports = async function (context, req) {
  context.log('Celtic FC Fan Hub API invoked from: ' + (req.headers['x-forwarded-for'] || 'local'));

  context.res = {
    status: 200,
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      status: 'online',
      club: 'Celtic Football Club',
      motto: 'A Club Like No Other — Est. 1887',
      stadium: {
        name: 'Celtic Park (Paradise)',
        location: 'Parkhead, Glasgow, Scotland',
        capacity: 60411
      },
      nextFixture: {
        opponent: 'Aberdeen FC',
        competition: 'Scottish Premiership',
        venue: 'Celtic Park (Home)',
        kickoff: 'Saturday, 15:00 GMT'
      },
      honours: {
        europeanCup: 1967,
        leagueTitles: 54,
        scottishCups: 42,
        leagueCups: 21
      },
      serverless: {
        runtime: 'Azure Functions v4 (Node.js)',
        cloudPlatform: 'Azure Static Web Apps',
        timestamp: new Date().toISOString(),
        method: req.method
      }
    }
  };
};
