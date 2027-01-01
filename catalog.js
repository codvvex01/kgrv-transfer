const sections=[
 {
  "title": "Полный проект",
  "files": [
   {
    "name": "README.md",
    "desc": "Состав комплекта и порядок переноса",
    "body": "# Полный проект\n\nВерсия 3.4 · Exercise Library\n\n1. Войдите в GitHub с разрешённым аккаунтом.\n2. Скачайте проект и Git bundle. Сверьте SHA256SUMS.\n3. Распакуйте ZIP и откройте CODEX_HANDOFF.md.\n4. Проверьте MANIFEST.csv, сборку и тесты в отдельной среде.\n\nЗдесь доступны открытые справки и примеры. Архивы, полный реестр, сервер и рабочая документация доступны через приватный репозиторий. При ошибке 404 проверьте доступ к нему. Сайт не запрашивает пароль или токен.\n",
    "link": ""
   },
   {
    "name": "kgrv-full-project.zip",
    "desc": "Все исходники, ресурсы и инструкции · 96,7 МиБ",
    "body": "",
    "link": "kgrv-full-project.zip"
   },
   {
    "name": "kgrv.bundle",
    "desc": "История Git · 217 коммитов · 34,6 МиБ",
    "body": "",
    "link": "kgrv.bundle"
   },
   {
    "name": "MANIFEST.csv",
    "desc": "Реестр файлов, размеры и SHA-256",
    "body": "",
    "link": "MANIFEST.csv"
   },
   {
    "name": "SHA256SUMS",
    "desc": "Контрольные суммы трёх файлов",
    "body": "28f58731b23b1204f4463bbf043fd24f2c337ffd4e1868e754a7114c9ec73851  kgrv-full-project.zip\nc34ab5011223fa45c5506b54bde62a834505880bc9ebdd0ed677c36ece84c1d4  kgrv.bundle\n2b89c71f0848f87d9b32494e0af64442d34747be6764dd9f7850ee456e3bedd0  MANIFEST.csv\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Клиентская часть",
  "files": [
   {
    "name": "CLIENT.md",
    "desc": "Карта экранов и оболочки PWA",
    "body": "# Клиентская часть\n\nГлавная, Спорт, Питание, Жизнь и Профиль используют общую навигацию. Локальная тренировка не зависит от доступности панели владельца. При обновлении проверяйте продолжение тренировки, ввод результатов и запуск без сети.\n",
    "link": ""
   },
   {
    "name": "viewport.css",
    "desc": "Пример учёта безопасной области",
    "body": "/* Пример, отдельный от рабочего кода */\n.dock {\n  position: absolute;\n  bottom: calc(12px + env(safe-area-inset-bottom, 0px));\n}\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Серверная часть",
  "files": [
   {
    "name": "SERVER.md",
    "desc": "Роли двух серверных компонентов",
    "body": "# Серверная часть\n\nПользовательский API подтверждает доступ к подписке. Панель владельца обслуживается отдельно. Для восстановления рабочего места использовать локальную имитацию API и новую тестовую базу. Все рабочие секреты остаются в защищённом окружении владельца.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Графический движок",
  "files": [
   {
    "name": "LIQUID_GLASS.md",
    "desc": "Оптика, капсула и адаптация",
    "body": "# Графический движок\n\nПри проверке переноса сравните прозрачность центра, блики по краям, читаемость и движение капсулы. Проверьте сниженное движение, поворот экрана, плавность прокрутки и доступность вкладок. Реализация и шейдеры находятся в закрытом архиве.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Intelligence",
  "files": [
   {
    "name": "INTELLIGENCE.md",
    "desc": "17 моделей, память и агентные операции",
    "body": "# Intelligence\n\nОбщая память требует разрешения и подтверждения записи. Временный чат проверяется отдельно. Действия агента проходят проверку, предпросмотр и подтверждение. Регрессионные тесты используют подмену API. Реальные платные запросы требуют согласования.\n",
    "link": ""
   },
   {
    "name": "models.json",
    "desc": "Публичные названия моделей",
    "body": "[\n  \"Claude Fable 5\",\n  \"Claude Haiku 4.5\",\n  \"Claude Opus 4.6\",\n  \"Claude Opus 4.7\",\n  \"Claude Opus 4.8\",\n  \"Claude Opus 5\",\n  \"Claude Sonnet 4.6\",\n  \"Claude Sonnet 5\",\n  \"GPT-5.6 Luna\",\n  \"GPT-6 Astra\",\n  \"GPT-6 Luna\",\n  \"GPT-6 Sol\",\n  \"GPT-6.1 Sol\",\n  \"GPT-6.1 Terra\",\n  \"GPT-6.2 Astra\",\n  \"GPT-6.2 Sol\",\n  \"GPT-6.3 Astra\"\n]",
    "link": ""
   }
  ]
 },
 {
  "title": "Библиотека упражнений",
  "files": [
   {
    "name": "EXERCISES.md",
    "desc": "Идентификаторы и материалы техники",
    "body": "# Библиотека упражнений\n\nВ каталоге 1 516 упражнений. Не изменяйте стабильные идентификаторы при добавлении изображений. Кадры реальной съёмки, фотографии и иллюстрации учитываются отдельно. При замене изображения сверяйте технику, источник, права и фазы движения.\n",
    "link": ""
   },
   {
    "name": "coverage.json",
    "desc": "Покрытие каталога изображениями",
    "body": "{\n  \"exercises\": 1516,\n  \"photographs\": 46,\n  \"videoStills\": 120,\n  \"illustrationsOnly\": 108,\n  \"missing\": 1242\n}",
    "link": ""
   }
  ]
 },
 {
  "title": "Базы данных",
  "files": [
   {
    "name": "STORAGE.md",
    "desc": "Что хранится на устройстве",
    "body": "# Базы данных\n\nЛокальные записи профиля, медиа и чаты остаются привязаны к устройству. Смена аккаунта разработки не переносит IndexedDB. Для проверок используйте чистый профиль. Производственная база не входит в архив.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Control Center",
  "files": [
   {
    "name": "CONTROL_CENTER.md",
    "desc": "Граница доступа владельца",
    "body": "# Control Center\n\nПанель владельца отделена от приложения. Вход в GitHub не даёт прав администратора kgrv. Не публикуйте панель или серверные конфигурации в Pages. Проверяйте доступ только на выделенном стенде.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Ресурсы",
  "files": [
   {
    "name": "ASSETS.md",
    "desc": "Медиа, шрифты и лицензии",
    "body": "# Ресурсы\n\n1 517 WebP включают различные размеры изображений. Кредиты, условия использования и контрольные суммы хранятся вместе с библиотекой в архиве. Сохраняйте сведения о лицензиях при переносе.\n",
    "link": ""
   },
   {
    "name": "OFL.txt",
    "desc": "Лицензия шрифта Inter",
    "body": "Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttps://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Тесты",
  "files": [
   {
    "name": "RESTORE.md",
    "desc": "Результаты восстановления",
    "body": "# Тесты\n\nПроверены 78 тестов основной версии и повтор тех же 78 тестов на исходниках iOS, 27 проверок Control Center и 10 проверок выпуска. Тестовые файлы удалось воспроизвести без расхождений. Для 17 моделей использовалась имитация. Отдельная проверка физического iPhone ещё нужна.\n",
    "link": ""
   },
   {
    "name": "check.py",
    "desc": "Пример проверки скачанных файлов",
    "body": "from pathlib import Path\nfrom hashlib import file_digest\n\nfor line in Path(\"SHA256SUMS\").read_text().splitlines():\n    expected, name = line.split()\n    with open(Path(name).name, \"rb\") as stream:\n        actual = file_digest(stream, \"sha256\").hexdigest()\n    if actual != expected:\n        raise ValueError(name)\n    print(name, \"OK\")\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Документация",
  "files": [
   {
    "name": "GUIDES.md",
    "desc": "Указатель закрытой документации",
    "body": "# Документация\n\nНачните с CODEX_HANDOFF.md и AGENTS.md. Затем изучите README.md, ARCHITECTURE.md и PROJECT_CONTEXT.md. Для данных и API см. DATABASE.md и API.md. Для выпуска см. DEPLOYMENT.md. История, ограничения и следующие шаги описаны в DEVELOPMENT_HISTORY.md, KNOWN_ISSUES.md и ROADMAP.md. Карта файлов находится в FILE_INDEX.md.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "История версий",
  "files": [
   {
    "name": "VERSIONS.md",
    "desc": "От Genesis до Exercise Library",
    "body": "# История версий\n\n3.0 · Genesis — объединение разделов.\n3.1 · Intelligence Evolution — память и планы.\n3.2 · Premium Edition — единый доступ.\n3.3 · Control Center — панель владельца.\n3.4 · Exercise Library — 1 516 упражнений.\n\nИсправление положения панели iOS находится только в тестовой версии.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Известные ошибки",
  "files": [
   {
    "name": "KNOWN_ISSUES.md",
    "desc": "Проверка положения навигации на iPhone",
    "body": "# Известные ошибки\n\nНа iPhone зафиксирован увеличенный зазор под навигацией. В тестовой версии общий контейнер и панель используют согласованную высоту. Требуется проверка установленного приложения на физическом iPhone после клавиатуры, возврата из фона и смены ориентации.\n\nЕщё 1 242 упражнения ожидают изображений.\n",
    "link": ""
   }
  ]
 },
 {
  "title": "Инструкции для Codex",
  "files": [
   {
    "name": "CODEX_HANDOFF.md",
    "desc": "Подключение нового аккаунта",
    "body": "# Инструкции для Codex\n\n1. Подключите аккаунт GitHub в новом Codex.\n2. Дайте доступ к закрытому репозиторию только доверенному участнику.\n3. Откройте project/CODEX_HANDOFF.md и project/AGENTS.md.\n4. Проверьте целостность, выполните тесты и сравните рабочую и тестовую версии.\n5. Сохраните изменения в отдельной ветке. Публикация требует подтверждения владельца.\n",
    "link": ""
   },
   {
    "name": "restore.sh",
    "desc": "Проверка архива и истории Git",
    "body": "set -eu\nsha256sum -c SHA256SUMS\npython3 -m zipfile -t kgrv-full-project.zip\npython3 -m zipfile -e kgrv-full-project.zip restored\ngit clone --mirror kgrv.bundle history.git\ngit -C history.git fsck --full\ncd restored\npython3 maintenance/check.py\n",
    "link": ""
   }
  ]
 }
];
