window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T18:19:49.936275",
  "elapsed_seconds": 311.13394689559937,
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
      "elapsed_seconds": 55.94148373603821,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.503488302230835,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.8575527667999268,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 2.9539129734039307,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 11.872231006622314,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 21.51261067390442,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 8.489070177078247,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 7.701465129852295,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 14.478242635726929,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 4.984071731567383,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 63.31414771080017,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 43.74166202545166,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 141.75588750839233,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.257643461227417,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.0726373195648193,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.447977066040039,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 4.793265104293823,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 65.19091534614563,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 7.0177857875823975,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.4085533618927,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.373510360717773,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.25034761428833,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.60407280921936,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.236887454986572,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.18370008468628,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.20394778251648,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.478909254074097,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.168975830078125,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 7.589534044265747,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.697744369506836,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 10.994118213653564,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 13.151750326156616,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 10.214418649673462,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 110.67632627487183,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 66.39658570289612,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 5.593114376068115,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 197.70550441741943,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 73.81457924842834,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.685237884521484,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.06733465194702148,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.06588244438171387,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 2.853343963623047,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 9.235817670822144,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 3.209477186203003,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 25.11190176010132,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 7.078594207763672,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 4.918531179428101,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 5.147412061691284,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 6.308115005493164,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 7.797710180282593,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 46.262176275253296,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 7.957473516464233,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 6.213941335678101,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 14.984704971313477,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 93.57568502426147,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 117.74844622612,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 9.796995162963867,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 6.015326499938965,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 8.498920917510986,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 43.393624782562256,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 81.57316040992737,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 5.713040590286255,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 1.9328413009643555,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 8.384084224700928,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 13.846739292144775,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 23.037420749664307,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 0.23345685005187988,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 95.3603823184967,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 46.54039931297302,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 33.07667851448059,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 30.29211139678955,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 8.493216037750244,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 8.468039989471436,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 8.018260717391968,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.9335105419158936,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 5.042113304138184,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 18.230400562286377,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 3.555790424346924,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 5.049299001693726,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.770981788635254,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 4.534538745880127,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 6.781305313110352,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 6.786748170852661,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.9952192306518555,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 147.64530324935913,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 5.016033172607422,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 6.221859693527222,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 5.1365087032318115,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 4.173351287841797,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.6464929580688477,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 8.601664543151855,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.22316670417785645,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 17.116677045822144,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 58.547728538513184,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.27107572555542,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 6.352874755859375,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 3.8264355659484863,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.297945976257324,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.1132378578186035,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.138929605484009,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.6344637870788574,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.903078317642212,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.852846145629883,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.6378378868103027,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 3.653022289276123,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.7285354137420654,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.7358598709106445,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.0853359699249268,
      "error": null,
      "timestamp": "2027-01-01T18:19:49.936534"
    }
  },
  "drifts": {}
};
