import crypto from "crypto";

/**
 * Generates a ZegoCloud Token04 server-side using AES-128-CBC (zero external dependencies).
 * Used by ZegoUIKitPrebuilt.generateKitTokenForProduction(appID, token, roomID, userID, userName).
 */
export function generateZegoToken04({
  appId,
  userId,
  secret,
  effectiveTimeInSeconds = 3600,
  roomId,
}) {
  if (!appId || !secret || secret.length !== 32) {
    throw new Error("Invalid ZegoCloud configuration: ZEGO_APP_ID and 32-char ZEGO_SERVER_SECRET are required.");
  }

  const createTime = Math.floor(Date.now() / 1000);
  const expire = createTime + effectiveTimeInSeconds;
  const nonce = crypto.randomInt(-2147483648, 2147483647);

  const payload = JSON.stringify({
    room_id: roomId,
    privilege: { 1: 1, 2: 1 },
    stream_id_list: null,
  });

  const tokenInfo = JSON.stringify({
    app_id: Number(appId),
    user_id: String(userId),
    nonce,
    ctime: createTime,
    expire,
    payload,
  });

  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", Buffer.from(secret, "utf8"), iv);
  const encrypted = Buffer.concat([cipher.update(tokenInfo, "utf8"), cipher.final()]);

  const buf = Buffer.alloc(8 + 2 + iv.length + 2 + encrypted.length);
  let offset = 0;
  buf.writeBigInt64BE(BigInt(expire), offset);
  offset += 8;
  buf.writeUInt16BE(iv.length, offset);
  offset += 2;
  iv.copy(buf, offset);
  offset += iv.length;
  buf.writeUInt16BE(encrypted.length, offset);
  offset += 2;
  encrypted.copy(buf, offset);

  return "04" + buf.toString("base64");
}
