# Biblioteca mineralógica V0.6 — fontes e limites

Catálogo educativo não comercial. Contém referências históricas e materiais de coleção; não equivale à lista IMA atual. Os dados privados dos exemplares não fazem parte deste repositório.

## Origem e atribuição

1. mineralogy.rocks, estudo *Unveiling carbonate mineral evolution across geological timescales using an integrated mineral database approach* (2025), https://www.sciencedirect.com/science/article/pii/S0012825225001679 ; https://github.com/mineralogy-rocks/carbonates-geology. Tabela `data/input/tbl_mineral.csv`, blob c3bf68a24eb7d6ccb138da59040e4d1aec003514. Os autores disponibilizam os dados de investigação e indicam MIT; nomes e fórmulas transformados, sem copiar descrições nem tabelas Mindat. RRUFF: Lafuente B, Downs RT, Yang H, Stone N (2015), The power of databases: the RRUFF project, https://www.rruff.net/ima-mineral-list/. Uso educativo/não comercial.

2. GeoSci-FFM/MineralTD, https://github.com/GeoSci-FFM/MineralTD, `MRMinerals.csv`, blob 52afdee7b2fa9fd6fedf7cae7a949739a9f6516c. Classes por correspondência nominal exata, traduzidas; licença MIT.

3. gemmology.dev, https://github.com/gemmology-dev/mineral-database. Propriedades escalares de 24 fichas selecionadas por correspondência nominal; valores numéricos filtrados por intervalo e unidades, sem utilizar descrições ou fotografias; licença MIT. Alguns termos permanecem em inglês.

4. Fichas anteriores do My Minerals e materiais de coleção, com referências indicadas na app. Não substituem identificação laboratorial.

## Validação estrutural

Ver `auditoria-biblioteca-v06.json`: 5.534 linhas na fonte histórica, 5.539 referências após conciliação de nomes e materiais de coleção, 5.526 fórmulas disponíveis, 371 classes, 50 fichas com clivagem. Dez fórmulas de origem foram excluídas devido a marcações que requerem revisão. A verificação de estrutura, unicidade, campos e correspondência nominal não constitui revisão científica independente de cada espécie. O índice histórico não abrange necessariamente as 6.261 espécies reconhecidas em janeiro de 2027. As propriedades ausentes não foram extrapoladas. A data de publicação do estudo não é a data de atualização de todas as espécies. Não é uma biblioteca exaustiva de propriedades físicas.

## Licenças das fontes

### mineralogy-rocks/carbonates-geology

MIT License

Copyright (c) 2023 mineralogy.rocks

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


---

### GeoSci-FFM/MineralTD

MIT License

Copyright (c) 2025 Goethe Universität Frankfurt, Institut für Geowissenschaften

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


---

### gemmology-dev/mineral-database

MIT License

Copyright (c) 2026 gemmology.dev

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
