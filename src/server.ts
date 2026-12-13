import app from './app.js';

const PORT = process.env.PORT || 3000;

// com isso o SuperTest importa o app(sem abrir 3000) e tanto o teste 200 quanro o 403 vão passar
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});