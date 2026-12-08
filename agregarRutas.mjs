import fs from 'fs';
import path from 'path';

// Carpetas que no queremos tocar bajo ningún punto de vista
const EXCLUIR_CARPETAS = new Set(['node_modules', '.next', '.git', '.vscode']);
const rootDir = process.cwd();

function procesarArchivosJSX(dir) {
    let elementos;
    try {
        elementos = fs.readdirSync(dir, { withFileTypes: true });
    } catch (error) {
        console.error(`Error leyendo la carpeta ${dir}:`, error.message);
        return;
    }

    for (const elemento of elementos) {
        const rutaCompleta = path.join(dir, elemento.name);

        if (elemento.isDirectory()) {
            // Si es una carpeta y no está excluida, entramos de forma recursiva
            if (!EXCLUIR_CARPETAS.has(elemento.name)) {
                procesarArchivosJSX(rutaCompleta);
            }
        } else {
            // Si es un archivo y termina en .jsx
            if (path.extname(elemento.name) === '.jsx') {
                // Generamos la ruta relativa y cambiamos las barras de Windows (\) a barras normales (/)
                const rutaRelativa = path.relative(rootDir, rutaCompleta).replace(/\\/g, '/');
                const comentario = `// ${rutaRelativa}\n`;

                try {
                    const contenidoActual = fs.readFileSync(rutaCompleta, 'utf-8');

                    // Verificamos que el archivo no tenga ya el comentario para no duplicarlo si ejecutás el script dos veces
                    if (!contenidoActual.startsWith(`// ${rutaRelativa}`)) {
                        fs.writeFileSync(rutaCompleta, comentario + contenidoActual, 'utf-8');
                        console.log(`✅ Modificado: ${rutaRelativa}`);
                    } else {
                        console.log(`⏭️  Omitido (ya tiene la ruta): ${rutaRelativa}`);
                    }
                } catch (err) {
                    console.error(`❌ Error al procesar ${rutaRelativa}:`, err.message);
                }
            }
        }
    }
}

console.log("Iniciando escaneo de archivos .jsx...\n");
procesarArchivosJSX(rootDir);
console.log("\n¡Proceso completado con éxito!");