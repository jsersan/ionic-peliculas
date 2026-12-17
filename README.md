# Ionic Películas

[![Ionic](https://img.shields.io/badge/Ionic-Framework-3880FF?logo=ionic&logoColor=white)](https://ionicframework.com/)
[![Angular](https://img.shields.io/badge/Angular-Framework-DD0031?logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](#licencia)

Aplicación de catálogo de películas desarrollada con **Ionic** y **Angular**. Permite explorar títulos, consultar información detallada y construir una interfaz móvil moderna a partir de datos obtenidos desde una API de películas.

## Descripción

`ionic-peliculas` es un proyecto práctico para aprender a consumir servicios HTTP, mostrar listados dinámicos y navegar entre vistas dentro de una aplicación Ionic. La aplicación está orientada a la consulta de películas y sirve como base para ampliar funcionalidades como búsquedas, filtros, favoritos o fichas detalladas.

El código prioriza la claridad y la reutilización de componentes, por lo que resulta útil tanto como ejemplo didáctico como punto de partida para un proyecto mayor.

## Características

- Listado de películas obtenidas desde una API externa.
- Consulta de información detallada de cada título.
- Interfaz responsive adaptada a móvil, tablet y escritorio.
- Navegación entre páginas mediante Angular Router e Ionic.
- Componentes de Ionic para tarjetas, listas, formularios y estados de carga.
- Manejo de peticiones HTTP y tipado de respuestas con TypeScript.
- Estilos personalizables mediante SCSS y variables de tema.
- Estructura preparada para añadir búsqueda, filtros y favoritos.

## Tecnologías

| Tecnología | Uso |
|---|---|
| Ionic Framework | Componentes de interfaz y navegación |
| Angular | Estructura, rutas y servicios |
| TypeScript | Tipado y lógica de la aplicación |
| RxJS | Gestión de peticiones y flujos asíncronos |
| HttpClient | Consumo de la API de películas |
| SCSS | Estilos y personalización visual |
| Capacitor | Empaquetado opcional para Android e iOS |
| Node.js y npm | Entorno de desarrollo |

## Requisitos previos

- Node.js 18 o superior.
- npm 9 o superior.
- Ionic CLI.
- Una clave de API del proveedor de datos utilizado.
- Navegador moderno.
- Opcional: Android Studio o Xcode para probar en dispositivos.

Instala Ionic CLI de forma global:

```bash
npm install -g @ionic/cli
```

Verifica el entorno:

```bash
node --version
npm --version
ionic --version
```

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/jsersan/ionic-peliculas.git
```

2. Entra en el directorio:

```bash
cd ionic-peliculas
```

3. Instala las dependencias:

```bash
npm install
```

4. Configura las variables de entorno o la clave de API. Consulta la sección [Configuración de la API](#configuración-de-la-api).

5. Arranca el servidor de desarrollo:

```bash
ionic serve
```

La aplicación se abrirá por defecto en `http://localhost:8100`.

## Configuración de la API

La aplicación necesita conectarse a un servicio de datos de películas. Habitualmente la configuración se encuentra en `src/environments/environment.ts` y `src/environments/environment.prod.ts`.

Un ejemplo de configuración basado en TMDB sería:

```ts
export const environment = {
  production: false,
  apiUrl: 'https://api.themoviedb.org/3',
  apiKey: 'TU_CLAVE_DE_API',
  imageUrl: 'https://image.tmdb.org/t/p/w500',
};
```

Y en el servicio HTTP:

```ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PeliculasService {
  constructor(private http: HttpClient) {}

  getPopulares(): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/movie/popular?api_key=${environment.apiKey}&language=es-ES`
    );
  }

  getDetalle(id: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/movie/${id}?api_key=${environment.apiKey}&language=es-ES`
    );
  }
}
```

Si el proyecto utiliza otro proveedor, como OMDb, adapta la URL base, los parámetros y el modelo de respuesta. No subas claves reales al repositorio: utiliza variables de entorno, archivos locales excluidos por `.gitignore` o un proxy de backend.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `ionic serve` | Inicia el servidor de desarrollo con recarga en caliente |
| `npm start` | Arranca el proyecto mediante npm, si está configurado |
| `npm run build` | Genera la compilación de producción |
| `ionic build` | Compila la aplicación con Ionic CLI |
| `npm test` | Ejecuta las pruebas unitarias |
| `npm run lint` | Analiza el código con el linter |

## Estructura del proyecto

La organización habitual de una aplicación Ionic con Angular es:

```text
ionic-peliculas/
├── src/
│   ├── app/
│   │   ├── pages/              # Vistas de la aplicación
│   │   ├── components/         # Componentes reutilizables
│   │   ├── services/           # Servicios de acceso a la API
│   │   ├── models/             # Interfaces y modelos de datos
│   │   ├── app.component.ts    # Componente raíz
│   │   ├── app.module.ts       # Módulo principal, si aplica
│   │   └── app-routing.module.ts
│   ├── assets/                 # Imágenes y recursos estáticos
│   ├── environments/           # Configuración por entorno
│   ├── theme/                  # Variables de tema
│   ├── global.scss             # Estilos globales
│   ├── index.html              # Documento principal
│   └── main.ts                 # Punto de entrada
├── android/                    # Proyecto Android, si existe
├── ios/                        # Proyecto iOS, si existe
├── capacitor.config.ts         # Configuración de Capacitor
├── angular.json                # Configuración de Angular CLI
├── ionic.config.json           # Configuración de Ionic
├── package.json                # Dependencias y scripts
└── README.md
```

La estructura exacta puede variar según la versión de Ionic y si el proyecto usa módulos o componentes standalone.

## Uso de la aplicación

El flujo principal suele ser:

1. Abrir la aplicación y cargar el listado de películas.
2. Seleccionar una película para ver su información detallada.
3. Volver al listado y continuar explorando.
4. Opcionalmente, buscar por título o filtrar por categoría si estas funciones están implementadas.

Ejemplo de tarjeta de película en una plantilla Ionic:

```html
<ion-card *ngFor="let pelicula of peliculas">
  <img [src]="imageUrl + pelicula.poster_path" [alt]="pelicula.title" />

  <ion-card-header>
    <ion-card-title>{{ pelicula.title }}</ion-card-title>
    <ion-card-subtitle>{{ pelicula.release_date | date:'yyyy' }}</ion-card-subtitle>
  </ion-card-header>

  <ion-card-content>
    {{ pelicula.overview }}
  </ion-card-content>

  <ion-button fill="clear" [routerLink]="['/detalle', pelicula.id]">
    Ver detalle
  </ion-button>
</ion-card>
```

Ejemplo de navegación con parámetros:

```ts
import { ActivatedRoute } from '@angular/router';

constructor(private route: ActivatedRoute) {}

ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.cargarPelicula(id);
}
```

## Manejo de estados de carga y errores

Para mejorar la experiencia de usuario, muestra indicadores mientras se obtienen los datos y ofrece un mensaje claro si la petición falla:

```html
<ion-spinner *ngIf="cargando"></ion-spinner>

<ion-text color="danger" *ngIf="error">
  No se ha podido cargar la información. Inténtalo de nuevo.
</ion-text>
```

En el componente:

```ts
cargando = false;
error = false;

cargarPeliculas(): void {
  this.cargando = true;
  this.error = false;

  this.peliculasService.getPopulares().subscribe({
    next: (respuesta) => {
      this.peliculas = respuesta.results;
      this.cargando = false;
    },
    error: () => {
      this.error = true;
      this.cargando = false;
    },
  });
}
```

## Personalización del tema

Los colores y estilos globales se definen en `src/theme/variables.scss` y `src/global.scss`. Ejemplo:

```scss
:root {
  --ion-color-primary: #3880ff;
  --ion-color-secondary: #3dc2ff;
  --ion-color-tertiary: #5260ff;
  --ion-background-color: #f4f5f8;
  --ion-text-color: #222428;
}
```

Para dar un estilo propio a las tarjetas:

```scss
ion-card {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
```

## Ejecución en dispositivos

### Android

```bash
ionic cap add android
ionic cap sync android
ionic cap open android
```

### iOS

Requiere macOS y Xcode:

```bash
ionic cap add ios
ionic cap sync ios
ionic cap open ios
```

Si el proyecto no utiliza Capacitor, adapta estos comandos a la herramienta de empaquetado configurada.

## Buenas prácticas

- No incluyas claves de API en el código fuente público.
- Centraliza las llamadas HTTP en servicios.
- Define interfaces para las respuestas de la API.
- Cancela suscripciones o utiliza operadores de RxJS para evitar fugas de memoria.
- Gestiona los estados de carga, error y lista vacía.
- Comprueba la interfaz en distintos tamaños de pantalla.
- Ejecuta el linter y las pruebas antes de enviar cambios.

## Solución de problemas

### No se cargan las películas

Comprueba que la clave de API es válida, que tienes conexión y que la URL base es correcta. Revisa también la consola del navegador y la pestaña Network.

### Error 401 o 403

El proveedor rechaza la petición. Verifica la autenticación, los permisos de la clave y si debes usar una cabecera `Authorization` en lugar de un parámetro de consulta.

### Las imágenes no aparecen

Confirma que la URL de imágenes es correcta y que el campo de póster existe en la respuesta. Algunos títulos no tienen imagen disponible.

### El comando `ionic` no se reconoce

```bash
npm install -g @ionic/cli
```

### Error tras instalar dependencias

```bash
rm -rf node_modules package-lock.json
npm install
```

### El puerto 8100 está ocupado

```bash
ionic serve --port 8200
```

## Contribuir

1. Haz un fork del repositorio.
2. Crea una rama para tu cambio:

```bash
git checkout -b feature/nueva-funcionalidad
```

3. Implementa la mejora y prueba la aplicación.
4. Confirma los cambios:

```bash
git commit -m "feat: añade búsqueda de películas"
```

5. Sube la rama y abre una pull request.

También puedes abrir un issue para reportar errores o proponer nuevas ideas.

## Licencia

Este proyecto se distribuye con fines educativos y de ejemplo. Consulta el archivo `LICENSE` del repositorio para conocer los términos exactos. Si no existe, contacta con el autor antes de reutilizar el código en un proyecto comercial.

## Autor

**jsersan**

- GitHub: [@jsersan](https://github.com/jsersan)
- Repositorio: [ionic-peliculas](https://github.com/jsersan/ionic-peliculas)

---

Aplicación creada con Ionic y Angular.
