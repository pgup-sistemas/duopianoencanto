import { google } from 'googleapis';
import { Readable } from 'stream';

function getAuth() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT;
  if (!raw) throw new Error('GOOGLE_SERVICE_ACCOUNT não configurado');
  const credentials = JSON.parse(raw);
  return new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/drive'],
  });
}

export interface UploadResult {
  id: string;
  name: string;
  embedUrl: string;   // para imagens: URL direta
  driveUrl: string;   // link do Drive
}

export async function uploadToDrive(
  file: { buffer: Buffer; name: string; mimeType: string },
  folderId: string
): Promise<UploadResult> {
  const auth = getAuth();
  const drive = google.drive({ version: 'v3', auth });

  const stream = Readable.from(file.buffer);

  const res = await drive.files.create({
    requestBody: {
      name: file.name,
      parents: [folderId],
    },
    media: {
      mimeType: file.mimeType,
      body: stream,
    },
    fields: 'id, name, webViewLink, webContentLink',
    supportsAllDrives: true,
  });

  const id = res.data.id!;

  // Torna o arquivo público (qualquer pessoa com o link pode ver)
  await drive.permissions.create({
    fileId: id,
    requestBody: { role: 'reader', type: 'anyone' },
    supportsAllDrives: true,
  });

  return {
    id,
    name: res.data.name!,
    embedUrl: `https://drive.google.com/uc?export=view&id=${id}`,
    driveUrl: res.data.webViewLink!,
  };
}
