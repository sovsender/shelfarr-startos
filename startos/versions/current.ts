import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.14.1:1',
  releaseNotes: {
    en_US:
      'Adds Manual Import (Admin → Manual Import): import a book that is already in a download folder, such as a torrent added to qBittorrent outside Shelfarr. Pick the file or folder and the book; Shelfarr renames it into your library with your import mode, so Hardlink keeps the torrent seeding. This package carries the feature as a patch until upstream Shelfarr has one.',
    es_ES:
      'Añade la importación manual (Admin → Manual Import): importa un libro que ya está en una carpeta de descargas, como un torrent añadido a qBittorrent fuera de Shelfarr. Elige el archivo o la carpeta y el libro; Shelfarr lo renombra en tu biblioteca con tu modo de importación, de modo que con Hardlink el torrent sigue compartiéndose. Este paquete incluye la función como un parche hasta que Shelfarr la incorpore.',
    de_DE:
      'Neu: manueller Import (Admin → Manual Import). Importiert ein Buch, das bereits in einem Download-Ordner liegt, etwa einen außerhalb von Shelfarr zu qBittorrent hinzugefügten Torrent. Datei oder Ordner und Buch auswählen; Shelfarr benennt es mit deinem Importmodus in die Bibliothek um, sodass der Torrent mit Hardlink weiter geseedet wird. Dieses Paket enthält die Funktion als Patch, bis Shelfarr selbst sie anbietet.',
    pl_PL:
      'Dodano import ręczny (Admin → Manual Import): importuje książkę, która już jest w folderze pobierania, np. torrent dodany do qBittorrent poza Shelfarr. Wybierz plik lub folder oraz książkę; Shelfarr przenosi ją do biblioteki pod nową nazwą zgodnie z trybem importu, więc przy Hardlink torrent nadal jest seedowany. Ten pakiet zawiera tę funkcję jako łatkę, dopóki Shelfarr jej nie doda.',
    fr_FR:
      'Ajoute l’import manuel (Admin → Manual Import) : importe un livre déjà présent dans un dossier de téléchargement, comme un torrent ajouté à qBittorrent en dehors de Shelfarr. Choisissez le fichier ou le dossier et le livre ; Shelfarr le renomme dans votre bibliothèque selon votre mode d’import, si bien qu’avec Hardlink le torrent continue d’être partagé. Ce paquet fournit la fonction sous forme de correctif tant que Shelfarr ne la propose pas.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
