FROM node:18-alpine     #imagen
WORKDIR /app            #Directorio
COPY package*.json ./   #copiar dependencias package.json desde el locar al contenedor
RUN npm install         #instalación de paquetes
COPY . .                #copia del codigo     
EXPOSE 3000             #expones el puerto
CMD ["node", "server.js"]   #arrancar el servidor