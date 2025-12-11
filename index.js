// index.js - File Metadata Microservice
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();

// ============ CONFIGURACIÓN MULTER (CRÍTICO) ============
// Usamos almacenamiento en MEMORIA (no guarda el archivo en disco)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // Límite de 10MB
  }
});

// ============ MIDDLEWARE ============
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (HTML, CSS)
app.use(express.static('public'));

// ============ RUTA PRINCIPAL (HTML) ============
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ============ RUTA DE LA API (EL ENDPOINT CLAVE) ============
// ATENCIÓN: 'upfile' debe coincidir EXACTAMENTE con el name del input
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  console.log('📤 POST /api/fileanalyse recibido');
  
  // 1. Verificar si llegó un archivo
  if (!req.file) {
    console.log('❌ Error: No se subió archivo');
    return res.json({ error: 'No file uploaded' });
  }
  
  // 2. Log en consola para depuración
  console.log('📄 Archivo recibido:', {
    originalname: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size
  });
  
  // 3. RESPONDER con el formato EXACTO que pide FreeCodeCamp
  // Esto es CLAVE: name, type, size (nada más)
  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  });
});

// ============ INICIAR SERVIDOR ============
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor ejecutándose en puerto ${PORT}`);
  console.log(`📌 Ruta principal: http://localhost:${PORT}`);
  console.log(`📌 Endpoint API: POST http://localhost:${PORT}/api/fileanalyse`);
  console.log(`⚠️  Campo requerido: 'upfile'`);
});