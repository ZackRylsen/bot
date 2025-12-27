require("./veloria")
const fs = require('fs')
const { version } = require("./package.json")
//~~~~~~~~~SETTING BOT~~~~~~~~~~//

// Bebas Ubah
global.owner = "623115944494"
global.nobot = "6187746113677"
global.namaowner = "XbilzOfficial"
global.namaBot = "Veloria Sylis"
global.title = "Veloria Multi Device"

// Jangan Di ubah
global.creator = `${owner}@s.whatsapp.net` 
global.foother = `© ${namaBot}`
global.versi = "4.0.0"
global.nama = namaBot 
global.namach = nama 
global.namafile = foother 
global.author = namaowner

// Bebas Ubah
// True = on || False = Off 
global.status = true
global.owneroff = true
global.autoread = true
global.autotyping = true
global.Antilinkgc = true
global.Antilinkch = true
global.antispam = true
global.onlygc = true

// Set Payment
global.qris = "https://"
global.dana = "08xxxxx"
global.gopay = "08xxxx"

// ===={ Set Link }
global.ch = 'https://whatsapp.com/channel/0029VbB4spI8vd1RoXcWXm0w'
global.idch = '120363418977603376@newsletter'
global.linkgc = 'https://chat.whatsapp.com/FKLOiDRsK4T9DcSvFGxNBx'
global.yt = 'https://youtube.com/@danzxnano'
global.nekorin = "https://api.nekorinn.my.id"
global.idgc = "12xxx@g.us"
// set prefix
global.setprefix = ".", "/", "#"

// User Sosmed
global.tt = "@danznano"
global.yt = "@danznano"
global.ig = "@jr_danzz"

// Setting Api cVPS
global.doToken = "APIKEY"
global.linodeToken = "APIKEY"

// Settings Api Panel Pterodactyl
global.egg = "15" // Egg ID
global.nestid = "5" // nest ID
global.loc = "1" // Location ID
global.domain = "https://"
global.apikey = "ptla" //ptla
global.capikey = "ptlc" //ptlc

// [ THEME URL & URL ] ========//
global.thumbnail = 'https://files.catbox.moe/12n69l.jpg'

// Settings reply ~~~~~~~~~//
global.mess = {
    owner: "Khusus Owner Bot Veloria Sylis",
    prem: "Khusus Premium Bot Veloria Sylis",
    group: "Khusus di Group Chat",
    admin: "Khusus Admin",
    botadmin: "Bot Harus Jadi Admin",
    private: "Khusus di Private Chat",
    done: "Sukses"
}

global.packname = nama
global.author = namaBot

//
global.gamewaktu = 60 // Game waktu
global.suit = {};
global.tictactoe = {};
global.petakbom = {};
global.kuis = {};
global.siapakahaku = {};
global.asahotak = {};
global.susunkata = {};
global.caklontong = {};
global.family100 = {};
global.tebaklirik = {};
global.tebaklagu = {};
global.tebakgambar2 = {};
global.tebakkimia = {};
global.tebakkata = {};
global.tebakkalimat = {};
global.tebakbendera = {};
global.tebakanime = {};
global.kuismath = {};

//~~~~~~~~~~~ DIEMIN ~~~~~~~~~~//

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
