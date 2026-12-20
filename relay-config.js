/* Relay server for online games (see README, "Relay server setup").
   Paste your Metered credentials link between the quotes, for example:
   window.TANKY_RELAY='https://yourapp.metered.live/api/v1/turn/credentials?apiKey=abc123';
   Leave it empty to use PeerJS's free public relay. */
window.TANKY_RELAY=[
   {
      urls: "stun:stun.relay.metered.ca:80",
    },
    {
      urls: "turn:standard.relay.metered.ca:80",
      username: "b76c777ebee410f893ef7346",
      credential: "laAA2GQIw+QkMfOH",
    },
    {
      urls: "turn:standard.relay.metered.ca:80?transport=tcp",
      username: "b76c777ebee410f893ef7346",
      credential: "laAA2GQIw+QkMfOH",
    },
    {
      urls: "turn:standard.relay.metered.ca:443",
      username: "b76c777ebee410f893ef7346",
      credential: "laAA2GQIw+QkMfOH",
    },
    {
      urls: "turns:standard.relay.metered.ca:443?transport=tcp",
      username: "b76c777ebee410f893ef7346",
      credential: "laAA2GQIw+QkMfOH",
    }];
