
const API = process.env.API ??  "https://Something.com/api" ;

//Token is sent with each request as a Cookie

export const UseApi = async (Route: string, Options: RequestInit = {}) => {
  try {
    const Config = {
      ...Options,
      headers: {
        "Content-Type": "application/json",
        ...Options.headers,
      },
    }
    if(Options.body && typeof Options.body === 'object'){
        Config.body = JSON.stringify(Options.body);      
    }

    const RouteFormat = Route.startsWith('/') ? Route : `/${Route}`;

    const Res = await fetch(API + RouteFormat, Config);
    const data = await Res.json();

    if (!Res.ok) {
      throw new Error(`Request failed: ${Res.status}`);
    }
    
    return data.data ?? data;
  } catch (error) {
    throw new Error(`Request failed: ${error}`);
  }
};
