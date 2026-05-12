# Nexanet Web

Landing page para Nexanet Serveis - Empresa de limpieza corporativa en Lleida.

## Stack Tecnológico

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**

## Desarrollo

```bash
# Instalar dependencias
cd nexanet-web
npm install

# Iniciar desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar producción
npm start
```

## Estructura

```
nexanet-web/
├── public/
│   └── images/          # Imágenes del proyecto
├── src/
│   ├── app/
│   │   ├── page.tsx     # Inicio
│   │   ├── servicios/    # Página de servicios
│   │   ├── sobre-nosotros/ # Sobre nosotros
│   │   └── contacto/    # Formulario de contacto
│   └── components/
│       ├── Header.tsx
│       └── Footer.tsx
├── tailwind.config.js
├── next.config.js
└── package.json
```

## Imágenes Requeridas

Coloca las siguientes imágenes en `/public/images/`:

- `logo.png` - Logo de Nexanet
- `hero-flota.jpg` - Imagen hero con flota de vehículos
- `limpieza-oficinas.jpg` - Servicio de oficinas
- `limpieza-obras.jpg` - Servicio de limpieza de obras
- `seguridad-prl.jpg` - Imagen de seguridad PRL

## Páginas

1. **/** - Inicio (Home)
2. **/servicios** - Servicios y precios
3. **/sobre-nosotros** - Legalidad y confianza
4. **/contacto** - Formulario de contacto
