import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.14.1:2',
  releaseNotes: {
    en_US:
      'Manual Import now searches your metadata providers for the book, like the Search page, so you can import a book you never requested. A book whose request Shelfarr could not fulfil can be chosen too, and the import completes that request. The Manual Import pages now work on phones.',
    es_ES:
      'La importación manual ahora busca el libro en tus proveedores de metadatos, como la página de búsqueda, así que puedes importar un libro que nunca solicitaste. También puedes elegir un libro cuya solicitud Shelfarr no pudo completar, y la importación completa esa solicitud. Las páginas de importación manual ahora funcionan en el móvil.',
    de_DE:
      'Der manuelle Import sucht das Buch jetzt wie die Suchseite bei deinen Metadatenanbietern, sodass du auch nie angefragte Bücher importieren kannst. Ein Buch, dessen Anfrage Shelfarr nicht erfüllen konnte, lässt sich ebenfalls wählen; der Import schließt diese Anfrage ab. Die Seiten des manuellen Imports funktionieren jetzt auf dem Handy.',
    pl_PL:
      'Import ręczny wyszukuje teraz książkę u dostawców metadanych, tak jak strona wyszukiwania, więc możesz zaimportować książkę, o którą nigdy nie prosiłeś. Można też wybrać książkę, której żądania Shelfarr nie zdołał zrealizować, a import je zakończy. Strony importu ręcznego działają teraz na telefonie.',
    fr_FR:
      'L’import manuel recherche désormais le livre auprès de vos fournisseurs de métadonnées, comme la page de recherche, pour importer un livre jamais demandé. Un livre dont Shelfarr n’a pas pu satisfaire la demande peut aussi être choisi, et l’import termine cette demande. Les pages d’import manuel fonctionnent désormais sur téléphone.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
