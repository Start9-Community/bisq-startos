import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.10.13:1',
  releaseNotes: {
    en_US: `Back up Bisq from StartOS before updating. This update is required to continue trading and using BSQ or the DAO. Downgrades are unavailable.

- Updates the bundled Tor to 0.4.9.17 and adds signed onion address claims for Bisq peers.
- Updates DAO consensus rules starting at Bitcoin block 980,500 and improves validation for trades, BSQ swaps, and payouts.

- New installations ask you to choose a Bitcoin connection before starting Bisq. If an existing installation cannot find its local node, install or update Bitcoin, or explicitly select **Bisq network fallback** in **Configure Bitcoin Connection**.

[Full Bisq 1.10.13 release notes](https://github.com/bisq-network/bisq/releases/tag/v1.10.13)`,
    es_ES: `Haz una copia de seguridad de Bisq desde StartOS antes de actualizar. Esta actualización es necesaria para seguir operando y utilizando BSQ o la DAO. No se puede volver a una versión anterior.

- Actualiza el Tor incluido a la versión 0.4.9.17 y añade firmas para las declaraciones de direcciones onion de los pares de Bisq.
- Actualiza las reglas de consenso de la DAO a partir del bloque 980 500 de Bitcoin y mejora la validación de operaciones, intercambios de BSQ y pagos.

- Las nuevas instalaciones piden elegir una conexión a Bitcoin antes de iniciar Bisq. Si una instalación existente no encuentra su nodo local, instala o actualiza Bitcoin, o selecciona **Alternativa de red Bisq** en **Configurar conexión a Bitcoin**.

[Notas completas de Bisq 1.10.13](https://github.com/bisq-network/bisq/releases/tag/v1.10.13)`,
    de_DE: `Sichern Sie Bisq vor dem Update über StartOS. Das Update ist erforderlich, um weiter zu handeln und BSQ oder die DAO zu nutzen. Eine Rückkehr zu einer älteren Version ist nicht möglich.

- Aktualisiert das mitgelieferte Tor auf Version 0.4.9.17 und führt signierte Angaben zu Onion-Adressen für Bisq-Peers ein.
- Aktualisiert die Konsensregeln der DAO ab Bitcoin-Block 980.500 und verbessert die Prüfung von Handelsgeschäften, BSQ-Swaps und Auszahlungen.

- Bei Neuinstallationen wählen Sie vor dem Start von Bisq eine Bitcoin-Verbindung. Falls eine bestehende Installation den lokalen Knoten nicht findet, installieren oder aktualisieren Sie Bitcoin oder wählen Sie unter **Bitcoin-Verbindung konfigurieren** die **Bisq-Netzwerk-Alternative**.

[Vollständige Versionshinweise zu Bisq 1.10.13](https://github.com/bisq-network/bisq/releases/tag/v1.10.13)`,
    pl_PL: `Przed aktualizacją wykonaj kopię zapasową Bisq w StartOS. Aktualizacja jest wymagana, aby nadal handlować i korzystać z BSQ lub DAO. Powrót do starszej wersji jest niedostępny.

- Aktualizuje dołączonego Tora do wersji 0.4.9.17 i wprowadza podpisywanie deklaracji adresów onion przez węzły Bisq.
- Aktualizuje reguły konsensusu DAO od bloku 980 500 Bitcoina oraz usprawnia weryfikację transakcji, wymian BSQ i wypłat.

- Nowe instalacje wymagają wyboru połączenia z Bitcoinem przed uruchomieniem Bisq. Jeśli istniejąca instalacja nie wykrywa lokalnego węzła, zainstaluj lub zaktualizuj Bitcoin albo wybierz **Tryb awaryjny sieci Bisq** w działaniu **Skonfiguruj połączenie z Bitcoinem**.

[Pełne informacje o wydaniu Bisq 1.10.13](https://github.com/bisq-network/bisq/releases/tag/v1.10.13)`,
    fr_FR: `Sauvegardez Bisq depuis StartOS avant la mise à jour. Cette mise à jour est nécessaire pour continuer à effectuer des transactions et à utiliser le BSQ ou la DAO. Le retour à une version antérieure est impossible.

- Met à jour la version intégrée de Tor vers la version 0.4.9.17 et ajoute la signature des déclarations d’adresses onion des pairs de Bisq.
- Met à jour les règles de consensus de la DAO à partir du bloc Bitcoin 980 500 et améliore la validation des transactions, des échanges de BSQ et des paiements.

- Les nouvelles installations demandent de choisir une connexion Bitcoin avant de démarrer Bisq. Si une installation existante ne trouve pas son nœud local, installez ou mettez à jour Bitcoin, ou sélectionnez **Repli sur le réseau Bisq** dans **Configurer la connexion Bitcoin**.

[Notes de version complètes de Bisq 1.10.13](https://github.com/bisq-network/bisq/releases/tag/v1.10.13)`,
  },
  migrations: { down: IMPOSSIBLE },
})
