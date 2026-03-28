# Usa a imagem oficial do Node.js (versão leve)
FROM node:20-alpine

# Define a pasta de trabalho dentro do container
WORKDIR /usr/src/app

# Copia os arquivos de dependência e instala
COPY package*.json ./
RUN npm install

# Copia todo o resto do seu código (app.js, db.js, mongo.js)
COPY . .

# Expõe a porta que a API usa
EXPOSE 3000

# Comando para rodar a aplicação
CMD ["node", "app.js"]
