const axios = require('axios');
const { text } = require('stream/consumers');


const PLACE_ID = '109983668079237';
const DISCORD_WEBHOOK = 'https://discord.com/api/webhooks/1434757803641409536/6TEd41r33PtOcI5v6f5BNQj2wNucpYoSBmd21ZV3g7NcVkp79DzYkzWVdb-kCUmcVrjy'


async function fetchServers(placeId, cursor = '') {
      const url = `https://games.roblox.com/v1/games/${placeId}/servers/Public?limit=100${cursor ? '&cursor=' + encodeURIComponent(cursor) : ''}`;
  const res = await axios.get(url, { timeout: 8000 });
  return res.data; 
}

async function postDiscordEmbed(serverInfo) {
    const embed = {
    title: `Servidor recomendado | ${serverInfo.name || 'Game'}`,
    description: serverInfo.note || '',
    fields: [
        { name: 'Players', value: `${serverInfo.playing}/${serverInfo.maxPlayers}`, inline: true },
        { name: 'Join Link', value: `[Click here to join](https://www.roblox.com/games/${PLACE_ID}/#${serverInfo.id})`, inline: true },
        { name: 'Ping', value: `${serverInfo.ping}ms`, inline: true }
    ],
    timestamp: new Date().toISOString(),
    footer: { text: 'Made by Papi Strawyh AKA Snacky' }
    };

    await axios.post(DISCORD_WEBHOOK, { embeds: [embed] });
}