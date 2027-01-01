window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T08:33:02.254001",
  "elapsed_seconds": 353.6154854297638,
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
      "elapsed_seconds": 54.48798704147339,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.5787670612335205,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.133119821548462,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 5.090643405914307,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 16.04089379310608,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 29.56435227394104,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 8.615758180618286,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 7.946767330169678,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 14.869460344314575,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 5.897580146789551,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 86.46632170677185,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 48.882681369781494,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 203.25938153266907,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.0367579460144043,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.8888540267944336,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.412773609161377,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 3.903782844543457,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 71.3245677947998,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 8.863107919692993,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.298262596130371,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.346394777297974,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.45227336883545,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.731366395950317,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.282374143600464,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.121431589126587,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.194211483001709,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.434252262115479,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.194131851196289,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 8.483623266220093,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.461068630218506,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 11.497607707977295,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 12.811933755874634,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 9.52472472190857,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 44.314857006073,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 100.84936594963074,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 5.26719069480896,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 245.83807706832886,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 136.4568531513214,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.673462152481079,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.17285490036010742,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.18735098838806152,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 3.7711992263793945,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 9.383223056793213,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 4.025880575180054,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 25.758388996124268,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 8.902475595474243,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 5.152238130569458,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 5.035800457000732,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 6.51615047454834,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 8.34752607345581,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 51.80264210700989,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 8.373313903808594,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 7.674083709716797,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 12.790453433990479,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 59.668750286102295,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 80.82742166519165,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 4.008227825164795,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 4.769601345062256,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 4.308104753494263,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 32.65072250366211,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 82.47391486167908,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 7.099632978439331,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 2.466691255569458,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 9.907986164093018,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 17.468913316726685,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 34.97749328613281,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 0.2822911739349365,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 129.07068157196045,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 52.155816078186035,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 51.17308735847473,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 36.74315619468689,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 9.899718999862671,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 9.925108194351196,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 11.266704797744751,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 4.098954916000366,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 6.1743128299713135,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 18.875831604003906,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 2.8678767681121826,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 5.416710615158081,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.327929735183716,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 4.174692630767822,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 6.586720943450928,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 9.661834239959717,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 3.0470101833343506,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 264.8149766921997,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 10.632630825042725,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 3.0904009342193604,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 8.62387490272522,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 4.3840601444244385,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.7026422023773193,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 7.203829765319824,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.40492868423461914,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 3.523911714553833,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 59.17410755157471,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.0999767780303955,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 4.902503252029419,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 3.2200639247894287,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 3.0045647621154785,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.784841775894165,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.959979772567749,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.8812506198883057,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.7901039123535156,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.1186585426330566,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 3.197126865386963,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 3.0375325679779053,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.0772881507873535,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.930835485458374,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.095874786376953,
      "error": null,
      "timestamp": "2027-01-01T08:33:02.254310"
    }
  },
  "drifts": {}
};
