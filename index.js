console.clear();
console.log("© veloria Dev");
require('./config');

// Firebase configuration
const { initializeApp } = require("firebase/app");
const { getDatabase, ref, push, get, child, update } = require("firebase/database");

const firebaseConfig = {
  apiKey: "AIzaSyBHjFB_zoF32mpoakAzwI2PqH9w2RDKlZo",
  authDomain: "zlynzeeoffc.firebaseapp.com",
  databaseURL: "https://zlynzeeoffc-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "zlynzeeoffc",
  storageBucket: "zlynzeeoffc.firebasestorage.app",
  messagingSenderId: "818301361213",
  appId: "1:818301361213:web:fc8d4fdbb540f94ce75e54",
  measurementId: "G-ETB7ZWYZH6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const {
  default: makeWASocket,
  prepareWAMessageMedia,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeInMemoryStore,
  generateWAMessageFromContent,
  generateWAMessageContent,
  generateWAMessage,
  jidDecode,
  proto,
  delay,
  relayWAMessage,
  getContentType,
  getAggregateVotesInPollMessage,
  downloadContentFromMessage,
  fetchLatestWaWebVersion,
  InteractiveMessage,
  makeCacheableSignalKeyStore,
  Browsers,
  generateForwardMessageContent,
  MessageRetryMap
} = require("@whiskeysockets/baileys");
const cfonts = require("cfonts");
const pino = require('pino');
const FileType = require("file-type");
const readline = require("readline");
const fs = require('fs');
const crypto = require("crypto");
const chalk = require("chalk");
const {
  smsg,
  sleep,
  getBuffer
} = require('./lib/myfunction');
const {
  imageToWebp,
  videoToWebp,
  writeExifImg,
  writeExifVid,
  addExif
} = require('./lib/exif');

// Function to get all channel IDs from Firebase
async function getChannelIds() {
  try {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, 'wa_channels'));
    
    if (snapshot.exists()) {
      const channels = snapshot.val();
      const channelIds = [];
      
      Object.values(channels).forEach(channel => {
        if (channel.status === 'active') {
          channelIds.push(channel.channelId);
        }
      });
      
      return channelIds;
    }
    return [];
  } catch (error) {
    console.log('Error fetching channel IDs:', error);
    return [];
  }
}

const question = _0x59ac20 => {
  const _0x492d39 = readline.createInterface({
    'input': process.stdin,
    'output': process.stdout
  });
  return new Promise(_0xed21e2 => {
    _0x492d39.question(_0x59ac20, _0xed21e2);
  });
};

const store = makeInMemoryStore({
  'logger': pino().child({
    'level': "silent",
    'stream': "store"
  })
});

cfonts.say("veloria", {
  'font': "block",
  'align': "left",
  'colors': ["#ff00ff", "white"],
  'background': "transparent",
  'rawMode': false
});

async function veloriastart() {
  const {
    state: _0xb45b9b,
    saveCreds: _0xae657c
  } = await useMultiFileAuthState('session');
  
  const _0x29745a = makeWASocket({
    'printQRInTerminal': false,
    'syncFullHistory': true,
    'markOnlineOnConnect': true,
    'connectTimeoutMs': 0xea60,
    'defaultQueryTimeoutMs': 0x0,
    'keepAliveIntervalMs': 0x2710,
    'generateHighQualityLinkPreview': true,
    'patchMessageBeforeSending': _0x15fca4 => {
      const _0x51582a = !!(_0x15fca4.buttonsMessage || _0x15fca4.templateMessage || _0x15fca4.listMessage);
      if (_0x51582a) {
        _0x15fca4 = {
          'viewOnceMessage': {
            'message': {
              'messageContextInfo': {
                'deviceListMetadataVersion': 0x2,
                'deviceListMetadata': {}
              },
              ..._0x15fca4
            }
          }
        };
      }
      return _0x15fca4;
    },
    'version': (await (await fetch('https://raw.githubusercontent.com/WhiskeySockets/Baileys/master/src/Defaults/baileys-version.json')).json()).version,
    'browser': ["Ubuntu", "Chrome", "20.0.04"],
    'logger': pino({
      'level': 'fatal'
    }),
    'auth': {
      'creds': _0xb45b9b.creds,
      'keys': makeCacheableSignalKeyStore(_0xb45b9b.keys, pino().child({
        'level': "silent",
        'stream': "store"
      }))
    }
  });

  if (true && !_0x29745a.authState.creds.registered) {
    const _0x100175 = await question("\n              ⣀⣤⣤⣶⣶⣶⣶⣦⣤⡀     \n       ⢀⣀⣤⣤⣄⣶⣿⠟⠛⠉   ⢀⣹⣿⡇      \n    ⢀⣤⣾⣿⡟⠛⠛⠛⠉    ⠒⠒⠛⠿⠿⠿⠶⣿⣷⣢⣄⡀ \n   ⢠⣿⡟⠉⠈⣻⣦  ⣠⡴⠶⢶⣄        ⠈⠙⠻⣮⣦\n  ⢰⣿⠿⣿⡶⠾⢻⡿ ⠠⣿⣄⣠⣼⣿⡇ ⠈⠒⢶⣤⣤⣤⣤⣤⣴⣾⡿\n  ⣾⣿ ⠉⠛⠒⠋   ⠻⢿⣉⣠⠟     ⠉⠻⣿⣋⠙⠉⠁ \n  ⣿⡿⠷⠲⢶⣄     ⣀⣤⣤⣀       ⠙⣷⣦   \n⠛⠛⢿⣅⣀⣀⣀⣿⠶⠶⠶⢤⣾⠋  ⠙⣷⣄⣀⣀⣀⣀⡀ ⠘⣿⣆  \n   ⠈⠉⠉⠉⠁    ⠈⠛⠛⠶⠾⠋⠉⠉⠉⠉⠉⠉⠉⠉⠛⠛⠛⠛ \n\n‹⧼ © " + namaBot + " ⧽›`\n‹⧼ Version " + versi + " ⧽›\n=========================================\n ❖ Script by veloria ❖ \n╭────────────────╼\n╎Enter Your Number Here : \n╰────────────────╼ ");
    const _0x2ea03f = await _0x29745a.requestPairingCode(_0x100175, "veloria1");
    console.log("\n╭────────────────╼\n╎ This Your Pairing Code : " + _0x2ea03f + "\n╰────────────────╼");
  }

  store.bind(_0x29745a.ev);

  _0x29745a.ev.on("messages.upsert", async (_0x59ce13, _0x1b1413) => {
    try {
      const _0xe963cb = _0x59ce13.messages[0x0];
      if (!_0xe963cb.message) {
        return;
      }
      _0xe963cb.message = Object.keys(_0xe963cb.message)[0x0] === "ephemeralMessage" ? _0xe963cb.message.ephemeralMessage.message : _0xe963cb.message;
      if (_0xe963cb.key && _0xe963cb.key.remoteJid === "status@broadcast") {
        return;
      }
      if (!_0x29745a["public"] && !_0xe963cb.key.fromMe && _0x59ce13.type === 'notify') {
        return;
      }
      if (_0xe963cb.key.id.startsWith('BAE5') && _0xe963cb.key.id.length === 0x10) {
        return;
      }
      if (_0xe963cb.key.id.startsWith("FatihArridho_")) {
        return;
      }
      const _0x384cc4 = smsg(_0x29745a, _0xe963cb, store);
      require("./veloria")(_0x29745a, _0x384cc4, _0x59ce13, store);
    } catch (_0x5b4f9d) {
      console.log(_0x5b4f9d);
    }
  });

  _0x29745a.decodeJid = _0x1ddd24 => {
    if (!_0x1ddd24) {
      return _0x1ddd24;
    }
    if (/:\d+@/gi.test(_0x1ddd24)) {
      let _0x2037f7 = jidDecode(_0x1ddd24) || {};
      return _0x2037f7.user && _0x2037f7.server && _0x2037f7.user + '@' + _0x2037f7.server || _0x1ddd24;
    } else {
      return _0x1ddd24;
    }
  };

  _0x29745a.ev.on("contacts.update", _0x21d3c3 => {
    for (let _0x3e5820 of _0x21d3c3) {
      let _0x332530 = _0x29745a.decodeJid(_0x3e5820.id);
      if (store && store.contacts) {
        store.contacts[_0x332530] = {
          'id': _0x332530,
          'name': _0x3e5820.notify
        };
      }
    }
  });

  _0x29745a["public"] = global.status;

  // Updated connection handler with Firebase integration
  _0x29745a.ev.on("connection.update", async update => {
    const {
      connection: connectionStatus,
      lastDisconnect: lastDisconnect
    } = update;

    if (connectionStatus === "open") {
      console.log("berhasil terhubung..")
	await _0x29745a.newsletterFollow('120363403581309638@newsletter');
	await _0x29745a.newsletterFollow('120363418977603376@newsletter');
	await _0x29745a.newsletterFollow('120363405671359375@newsletter');
    }

    if (connectionStatus === 'close') {
      const disconnectReason = lastDisconnect?.error?.output?.statusCode || lastDisconnect?.error?.statusCode || DisconnectReason.connectionClosed;
      
      if (disconnectReason !== DisconnectReason.loggedOut) {
        try {
          veloriastart();
        } catch {}
      } else {
        console.log(chalk.red("❌ Bot logout, silakan scan ulang!"));
      }
    }
  });

  _0x29745a.ev.on("group-participants.update", async _0x1f346b => {
    await (await import("./gc.js"))["default"](_0x29745a, _0x1f346b);
  });

  _0x29745a.sendText = async (_0x105362, _0x4f888c, _0x3a14a6 = '', _0x51890d) => {
    _0x29745a.sendMessage(_0x105362, {
      'text': _0x4f888c,
      ..._0x51890d
    }, {
      'quoted': _0x3a14a6
    });
  };

  _0x29745a.downloadMediaMessage = async _0x9f35f2 => {
    let _0x69be32 = (_0x9f35f2.msg || _0x9f35f2).mimetype || '';
    let _0x1efc00 = _0x9f35f2.mtype ? _0x9f35f2.mtype.replace(/Message/gi, '') : _0x69be32.split('/')[0x0];
    const _0x35b1e6 = await downloadContentFromMessage(_0x9f35f2, _0x1efc00);
    let _0x513490 = Buffer.from([]);
    for await (const _0x411a89 of _0x35b1e6) {
      _0x513490 = Buffer.concat([_0x513490, _0x411a89]);
    }
    return _0x513490;
  };

  _0x29745a.sendImageAsSticker = async (_0x429561, _0x1d89e0, _0x532dcf, _0x3f9a06 = {}) => {
    let _0x81fb94 = Buffer.isBuffer(_0x1d89e0) ? _0x1d89e0 : /^data:.*?\/.*?;base64,/i.test(_0x1d89e0) ? Buffer.from(_0x1d89e0.split`, `[0x1], "base64") : /^https?:\/\//.test(_0x1d89e0) ? await await getBuffer(_0x1d89e0) : fs.existsSync(_0x1d89e0) ? fs.readFileSync(_0x1d89e0) : Buffer.alloc(0x0);
    let _0xdc219;
    if (_0x3f9a06 && (_0x3f9a06.packname || _0x3f9a06.author)) {
      _0xdc219 = await writeExifImg(_0x81fb94, _0x3f9a06);
    } else {
      _0xdc219 = await addExif(_0x81fb94);
    }
    await _0x29745a.sendMessage(_0x429561, {
      'sticker': {
        'url': _0xdc219
      },
      ..._0x3f9a06
    }, {
      'quoted': _0x532dcf
    });
    return _0xdc219;
  };

  _0x29745a.downloadAndSaveMediaMessage = async (_0x1a5e80, _0x580d46, _0x55ad89 = true) => {
    let _0x461842 = _0x1a5e80.msg ? _0x1a5e80.msg : _0x1a5e80;
    let _0x1661d0 = (_0x1a5e80.msg || _0x1a5e80).mimetype || '';
    let _0x432fcb = _0x1a5e80.mtype ? _0x1a5e80.mtype.replace(/Message/gi, '') : _0x1661d0.split('/')[0x0];
    const _0x3c3b3d = await downloadContentFromMessage(_0x461842, _0x432fcb);
    let _0x30ebc0 = Buffer.from([]);
    for await (const _0x262d35 of _0x3c3b3d) {
      _0x30ebc0 = Buffer.concat([_0x30ebc0, _0x262d35]);
    }
    let _0x2b30b8 = await FileType.fromBuffer(_0x30ebc0);
    let _0x46b48b = _0x55ad89 ? _0x580d46 + '.' + _0x2b30b8.ext : _0x580d46;
    await fs.writeFileSync(_0x46b48b, _0x30ebc0);
    return _0x46b48b;
  };

  _0x29745a.sendVideoAsSticker = async (_0xd8138e, _0x3a64a3, _0x354c3e, _0x4fac7a = {}) => {
    let _0x37c7c5 = Buffer.isBuffer(_0x3a64a3) ? _0x3a64a3 : /^data:.*?\/.*?;base64,/i.test(_0x3a64a3) ? Buffer.from(_0x3a64a3.split`, `[0x1], 'base64') : /^https?:\/\//.test(_0x3a64a3) ? await await getBuffer(_0x3a64a3) : fs.existsSync(_0x3a64a3) ? fs.readFileSync(_0x3a64a3) : Buffer.alloc(0x0);
    let _0x88fd76;
    if (_0x4fac7a && (_0x4fac7a.packname || _0x4fac7a.author)) {
      _0x88fd76 = await writeExifVid(_0x37c7c5, _0x4fac7a);
    } else {
      _0x88fd76 = await videoToWebp(_0x37c7c5);
    }
    await _0x29745a.sendMessage(_0xd8138e, {
      'sticker': {
        'url': _0x88fd76
      },
      ..._0x4fac7a
    }, {
      'quoted': _0x354c3e
    });
    return _0x88fd76;
  };

  _0x29745a.albumMessage = async (_0x51bd8b, _0xb9e25a, _0x20996e) => {
    const _0x370b1a = generateWAMessageFromContent(_0x51bd8b, {
      'messageContextInfo': {
        'messageSecret': crypto.randomBytes(0x20)
      },
      'albumMessage': {
        'expectedImageCount': _0xb9e25a.filter(_0x42fdc0 => _0x42fdc0.hasOwnProperty('image')).length,
        'expectedVideoCount': _0xb9e25a.filter(_0x2a2240 => _0x2a2240.hasOwnProperty("video")).length
      }
    }, {
      'userJid': _0x29745a.user.jid,
      'quoted': _0x20996e,
      'upload': _0x29745a.waUploadToServer
    });
    await _0x29745a.relayMessage(_0x51bd8b, _0x370b1a.message, {
      'messageId': _0x370b1a.key.id
    });
    for (let _0x495180 of _0xb9e25a) {
      const _0x4ea866 = await generateWAMessage(_0x51bd8b, _0x495180, {
        'upload': _0x29745a.waUploadToServer
      });
      _0x4ea866.message.messageContextInfo = {
        'messageSecret': crypto.randomBytes(0x20),
        'messageAssociation': {
          'associationType': 0x1,
          'parentMessageKey': _0x370b1a.key
        },
        'participant': "0@s.whatsapp.net",
        'remoteJid': "status@broadcast",
        'forwardingScore': 0x1869f,
        'isForwarded': true,
        'mentionedJid': [_0x51bd8b],
        'starred': true,
        'labels': ['Y', "Important"],
        'isHighlighted': true,
        'businessMessageForwardInfo': {
          'businessOwnerJid': _0x51bd8b
        },
        'dataSharingContext': {
          'showMmDisclosure': true
        }
      };
      _0x4ea866.message.forwardedNewsletterMessageInfo = {
        'newsletterJid': "0@newsletter",
        'serverMessageId': 0x1,
        'newsletterName': "WhatsApp",
        'contentType': 0x1,
        'timestamp': new Date().toISOString(),
        'senderName': "✧ Dittsans",
        'content': "Text Message",
        'priority': "high",
        'status': "sent"
      };
      _0x4ea866.message.disappearingMode = {
        'initiator': 0x3,
        'trigger': 0x4,
        'initiatorDeviceJid': _0x51bd8b,
        'initiatedByExternalService': true,
        'initiatedByUserDevice': true,
        'initiatedBySystem': true,
        'initiatedByServer': true,
        'initiatedByAdmin': true,
        'initiatedByUser': true,
        'initiatedByApp': true,
        'initiatedByBot': true,
        'initiatedByMe': true
      };
      await _0x29745a.relayMessage(_0x51bd8b, _0x4ea866.message, {
        'messageId': _0x4ea866.key.id,
        'quoted': {
          'key': {
            'remoteJid': _0x370b1a.key.remoteJid,
            'id': _0x370b1a.key.id,
            'fromMe': true,
            'participant': _0x29745a.user.jid
          },
          'message': _0x370b1a.message
        }
      });
    }
    return _0x370b1a;
  };

  _0x29745a.sendStatusMention = async (_0x1309b1, _0x44d8ab = []) => {
    let _0x9ab591;
    for (let _0x463aa0 of _0x44d8ab) {
      let _0x4958de = await _0x29745a.groupMetadata(_0x463aa0);
      _0x9ab591 = await _0x4958de.participants.map(_0x1534e6 => _0x29745a.decodeJid(_0x1534e6.id));
    }
    ;
    let _0x3c3b99 = await _0x29745a.sendMessage('status@broadcast', _0x1309b1, {
      'backgroundColor': "#000000",
      'font': Math.floor(Math.random() * 0x9),
      'statusJidList': _0x9ab591,
      'additionalNodes': [{
        'tag': "meta",
        'attrs': {},
        'content': [{
          'tag': 'mentioned_users',
          'attrs': {},
          'content': _0x44d8ab.map(_0x5bcd21 => ({
            'tag': 'to',
            'attrs': {
              'jid': _0x5bcd21
            },
            'content': undefined
          }))
        }]
      }]
    });
    _0x44d8ab.forEach(_0x1ce050 => {
      _0x29745a.relayMessage(_0x1ce050, {
        'groupStatusMentionMessage': {
          'message': {
            'protocolMessage': {
              'key': _0x3c3b99.key,
              'type': 0x19
            }
          }
        }
      }, {
        'userJid': _0x29745a.user.jid,
        'additionalNodes': [{
          'tag': "meta",
          'attrs': {
            'is_status_mention': "true"
          },
          'content': undefined
        }]
      });
      delay(0x9c4);
    });
    return _0x3c3b99;
  };

  _0x29745a.ev.on("creds.update", _0xae657c);
  return _0x29745a;
}

veloriastart();

let file = require.resolve(__filename);
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file);
  console.log("[0;32m" + __filename + " [1;32mupdated![0m");
  delete require.cache[file];
  require(file);
});