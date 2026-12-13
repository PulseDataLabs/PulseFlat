window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2026-12-13T08:33:47.096423",
  "elapsed_seconds": 395.1413908004761,
  "status": "error",
  "summary": {
    "total": 108,
    "success": 106,
    "failed": 2,
    "drifts": 0
  },
  "scrapers": {
    "onu_pacto_global": {
      "status": "success",
      "elapsed_seconds": 69.59812140464783,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.7230441570281982,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 3.1291286945343018,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 3.0031304359436035,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 15.90435791015625,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 2.5358028411865234,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 6.309215545654297,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 6.831272840499878,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 11.36737608909607,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 5.021401405334473,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 67.91986393928528,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 37.23586940765381,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 219.99042510986328,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_fiis": {
      "status": "success",
      "elapsed_seconds": 6.023130893707275,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 4.688239574432373,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 0.44554662704467773,
      "error": "Traceback (most recent call last):\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1116, in json\n    return complexjson.loads(self.text, **kwargs)\n           ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/json/__init__.py\", line 352, in loads\n    return _default_decoder.decode(s)\n           ~~~~~~~~~~~~~~~~~~~~~~~^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/json/decoder.py\", line 345, in decode\n    obj, end = self.raw_decode(s, idx=_w(s, 0).end())\n               ~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/json/decoder.py\", line 363, in raw_decode\n    raise JSONDecodeError(\"Expecting value\", s, err.value) from None\njson.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)\n\nDuring handling of the above exception, another exception occurred:\n\nTraceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_financeiros.py\", line 129, in fetch\n    df = pd.DataFrame(capturar())\n                      ~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_financeiros.py\", line 81, in capturar\n    dados = resp.json()\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1120, in json\n    raise RequestsJSONDecodeError(e.msg, e.doc, e.pos)\nrequests.exceptions.JSONDecodeError: Expecting value: line 1 column 1 (char 0)\n",
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 4.374713182449341,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 27.690563917160034,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 6.792417049407959,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.486643075942993,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_ibov": {
      "status": "success",
      "elapsed_seconds": 3.633270740509033,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_smll": {
      "status": "success",
      "elapsed_seconds": 3.3684401512145996,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "success",
      "elapsed_seconds": 3.4728410243988037,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_isee": {
      "status": "success",
      "elapsed_seconds": 3.5420589447021484,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "success",
      "elapsed_seconds": 4.085917949676514,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "success",
      "elapsed_seconds": 3.6954050064086914,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "success",
      "elapsed_seconds": 2.935539722442627,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "success",
      "elapsed_seconds": 3.6763057708740234,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 14.537276029586792,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.262319564819336,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 11.148991584777832,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 13.488255500793457,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 3.972578287124634,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 47.67510151863098,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 143.15858840942383,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 62.804091930389404,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 170.81225490570068,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 76.98012161254883,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 27.848942279815674,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_isin_emissores": {
      "status": "success",
      "elapsed_seconds": 6.41837739944458,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_isin_ativos": {
      "status": "success",
      "elapsed_seconds": 43.905097246170044,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 2.6401145458221436,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 7.452216863632202,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 3.023197650909424,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "error",
      "elapsed_seconds": 61.62163162231445,
      "error": "Traceback (most recent call last):\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/connectionpool.py\", line 540, in _make_request\n    response = conn.getresponse()\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/connection.py\", line 638, in getresponse\n    httplib_response = super().getresponse()\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/http/client.py\", line 1478, in getresponse\n    response.begin()\n    ~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/http/client.py\", line 343, in begin\n    version, status, reason = self._read_status()\n                              ~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/http/client.py\", line 304, in _read_status\n    line = str(self.fp.readline(_MAXLINE + 1), \"iso-8859-1\")\n               ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/socket.py\", line 723, in readinto\n    return self._sock.recv_into(b)\n           ~~~~~~~~~~~~~~~~~~~~^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/ssl.py\", line 1315, in recv_into\n    return self.read(nbytes, buffer)\n           ~~~~~~~~~^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/ssl.py\", line 1149, in read\n    return self._sslobj.read(len, buffer)\n           ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^\nTimeoutError: The read operation timed out\n\nThe above exception was the direct cause of the following exception:\n\nTraceback (most recent call last):\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/adapters.py\", line 696, in send\n    resp = conn.urlopen(\n        method=request.method,\n    ...<9 lines>...\n        chunked=chunked,\n    )\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/connectionpool.py\", line 847, in urlopen\n    retries = retries.increment(\n        method, url, error=new_e, _pool=self, _stacktrace=sys.exc_info()[2]\n    )\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/util/retry.py\", line 510, in increment\n    raise reraise(type(error), error, _stacktrace)\n          ~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/util/util.py\", line 39, in reraise\n    raise value\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/connectionpool.py\", line 793, in urlopen\n    response = self._make_request(\n        conn,\n    ...<10 lines>...\n        **response_kw,\n    )\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/connectionpool.py\", line 542, in _make_request\n    self._raise_timeout(err=e, url=url, timeout_value=read_timeout)\n    ~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/urllib3/connectionpool.py\", line 373, in _raise_timeout\n    raise ReadTimeoutError(\n        self, url, f\"Read timed out. (read timeout={timeout_value})\"\n    ) from err\nurllib3.exceptions.ReadTimeoutError: HTTPSConnectionPool(host='www.b3.com.br', port=443): Read timed out. (read timeout=30)\n\nDuring handling of the above exception, another exception occurred:\n\nTraceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_economicos_fwf.py\", line 98, in fetch\n    rows, header = capturar(self.target_date)\n                   ~~~~~~~~^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_economicos_fwf.py\", line 55, in capturar\n    resp = session.get(url, timeout=180)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 784, in send\n    r = adapter.send(request, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/adapters.py\", line 742, in send\n    raise ReadTimeout(e, request=request)\nrequests.exceptions.ReadTimeout: HTTPSConnectionPool(host='www.b3.com.br', port=443): Read timed out. (read timeout=30)\n",
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 21.361357927322388,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 66.80956149101257,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 24.284408569335938,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 12.060841083526611,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 9.466692209243774,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 40.47842288017273,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 10.275240421295166,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 8.226838111877441,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 16.277903079986572,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 61.233941078186035,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 91.82705736160278,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 6.246635913848877,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 5.09053373336792,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 9.3860604763031,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 33.227243423461914,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 65.90472102165222,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 4.4687819480896,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 1.789299488067627,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 8.023308753967285,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 4.783543586730957,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 48.76564836502075,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_cotahist_anual": {
      "status": "success",
      "elapsed_seconds": 349.44570755958557,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 174.73299622535706,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 21.001817226409912,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 34.85359501838684,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 20.38594698905945,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 6.680267333984375,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 7.4792962074279785,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 7.791726589202881,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.4643714427948,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 3.952000856399536,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 12.150676965713501,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 3.776599407196045,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 3.988454580307007,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.8438942432403564,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 3.681786060333252,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 5.634430170059204,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 7.302060127258301,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.7759854793548584,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 109.21806526184082,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 5.971644401550293,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 5.828948736190796,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 5.554194688796997,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 3.5771665573120117,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 2.978994369506836,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 91.16702222824097,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 3.6113932132720947,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 19.892542362213135,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 212.37852835655212,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 10.240840911865234,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 12.791332483291626,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.6995434761047363,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.7173001766204834,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.1651716232299805,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.6228232383728027,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.685028314590454,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.7928237915039062,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.615577459335327,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.6680843830108643,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 3.0438404083251953,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.660581111907959,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.9129178524017334,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 3.0838992595672607,
      "error": null,
      "timestamp": "2026-12-13T08:33:47.096708"
    }
  },
  "drifts": {}
};
