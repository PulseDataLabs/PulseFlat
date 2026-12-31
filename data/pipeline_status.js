window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2026-12-31T17:58:18.993292",
  "elapsed_seconds": 408.4324541091919,
  "status": "error",
  "summary": {
    "total": 108,
    "success": 96,
    "failed": 12,
    "drifts": 0
  },
  "scrapers": {
    "onu_pacto_global": {
      "status": "success",
      "elapsed_seconds": 72.18600940704346,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 3.2083871364593506,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 3.2053322792053223,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 2.788003444671631,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 12.329249858856201,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 21.398874521255493,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 7.773999214172363,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 8.297085523605347,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 14.358767986297607,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 4.924466371536255,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 63.41508102416992,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 43.04216146469116,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 208.80127811431885,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.40103983879089355,
      "error": "SystemExit(1)",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.1730027198791504,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.336356401443481,
      "error": "SystemExit(1)",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 4.485079288482666,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 55.80866885185242,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 7.726060152053833,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.4793272018432617,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.374022960662842,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.236457824707031,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.472540378570557,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.36486029624939,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.206438779830933,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.300841093063354,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.504572629928589,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.23806643486023,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 6.220788955688477,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.5279541015625,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 10.448695421218872,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 12.328248023986816,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 4.699190378189087,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 106.39725136756897,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 109.68441772460938,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 4.642360687255859,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 248.22607970237732,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 71.6648325920105,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.472246646881104,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.07566332817077637,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.22019314765930176,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 3.61429500579834,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 8.80050539970398,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 4.7671990394592285,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 23.223238468170166,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 7.154748201370239,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 5.309737682342529,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 5.263104677200317,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 8.275622606277466,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 11.056462287902832,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 42.916945934295654,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 8.183184146881104,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 6.933307647705078,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 16.07481575012207,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 109.63677835464478,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 142.45673322677612,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 3.6127068996429443,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 6.107956409454346,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 9.874839067459106,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 63.50569486618042,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 106.5447940826416,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 8.662540197372437,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 5.537335395812988,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 11.491583347320557,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 14.20333743095398,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 25.663715839385986,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_cotahist_anual": {
      "status": "success",
      "elapsed_seconds": 355.0011146068573,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 148.40949535369873,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 47.003735065460205,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 27.6232008934021,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 29.93412709236145,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 9.298696994781494,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 9.44098448753357,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 8.778486967086792,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.644651174545288,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 5.426874876022339,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 15.215874195098877,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 3.304485559463501,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 4.572551965713501,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.8753294944763184,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 4.41150164604187,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 6.517882823944092,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 9.584035396575928,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.727174997329712,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 145.2962944507599,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 4.0246665477752686,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 2.9766719341278076,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 3.0968048572540283,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 3.6830458641052246,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.7380659580230713,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 8.10033369064331,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.22217702865600586,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 14.06115436553955,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 22.759105443954468,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.2423672676086426,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 3.800588607788086,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 3.122157096862793,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.9054927825927734,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.2591800689697266,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.659851312637329,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.630366802215576,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.803929328918457,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.8914270401000977,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.872246026992798,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.9646413326263428,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.7108399868011475,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 4.1799070835113525,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.731091022491455,
      "error": null,
      "timestamp": "2026-12-31T17:58:18.993784"
    }
  },
  "drifts": {}
};
