window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-02T08:31:16.838064",
  "elapsed_seconds": 249.50805687904358,
  "status": "error",
  "summary": {
    "total": 108,
    "success": 95,
    "failed": 13,
    "drifts": 0
  },
  "scrapers": {
    "onu_pacto_global": {
      "status": "success",
      "elapsed_seconds": 50.97100210189819,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 3.161363124847412,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 3.536151647567749,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 3.0461502075195312,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 11.123561382293701,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 17.73392081260681,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 8.03181004524231,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 7.27015233039856,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 12.11698603630066,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 5.643087387084961,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 46.75553631782532,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 34.80611276626587,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 107.98485803604126,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.06886887550354004,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.1615915298461914,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.428856611251831,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 3.6016128063201904,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 48.232508420944214,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 6.970019578933716,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.1595025062561035,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.171882152557373,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.171825647354126,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.403027534484863,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.392194509506226,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.153888940811157,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.534200668334961,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.32627248764038,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.274261951446533,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 6.637972593307495,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.391155958175659,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 12.925280332565308,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 11.838332176208496,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 5.265202283859253,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 44.24359154701233,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 75.59781408309937,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 5.2418060302734375,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 170.17717242240906,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 89.35954260826111,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 11.710143089294434,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.08817577362060547,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.05679941177368164,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 2.416590452194214,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 8.094310998916626,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 3.751223087310791,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 24.38089632987976,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 7.666132926940918,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 5.612134695053101,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 6.058760404586792,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 7.5827717781066895,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 8.781787633895874,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 29.125856399536133,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 8.151434421539307,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 6.7264909744262695,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 12.72643494606018,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 42.51376938819885,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 72.06958627700806,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 3.7363336086273193,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 3.2410855293273926,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 3.5764153003692627,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 20.399475812911987,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 67.5356674194336,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 3.4341423511505127,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 1.7310001850128174,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 9.034441471099854,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 10.737000703811646,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 21.967437505722046,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 0.20778775215148926,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 83.68371844291687,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 37.28159809112549,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 17.865545511245728,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 23.00901508331299,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 6.161650657653809,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 8.78524112701416,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 9.190463304519653,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.0883126258850098,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 4.839713096618652,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 9.137624263763428,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 3.00081205368042,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 4.79050350189209,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.695878028869629,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 4.0939507484436035,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 6.71753716468811,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 9.431276082992554,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.8855888843536377,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 72.12046337127686,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 4.829729080200195,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 3.8662946224212646,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 3.8703556060791016,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 2.796505928039551,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.7995033264160156,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 9.081340789794922,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.08711123466491699,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 1.5601017475128174,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 38.78440451622009,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.477588176727295,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 5.231979131698608,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.9083178043365479,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.5935535430908203,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 2.8545591831207275,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.5413904190063477,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.2827248573303223,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.9261415004730225,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.76220440864563,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.6327028274536133,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.5476772785186768,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.257284641265869,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.299121618270874,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.9571704864501953,
      "error": null,
      "timestamp": "2027-01-02T08:31:16.838370"
    }
  },
  "drifts": {}
};
