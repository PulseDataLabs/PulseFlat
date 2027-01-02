window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-02T04:44:47.397055",
  "elapsed_seconds": 249.5205864906311,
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
      "elapsed_seconds": 50.64360046386719,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.4499075412750244,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.5499696731567383,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 2.224039316177368,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 11.290984869003296,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 16.4057400226593,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 7.802260160446167,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 8.520317554473877,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 11.230744123458862,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 3.6331441402435303,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 57.39641046524048,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 33.957741022109985,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 125.51170134544373,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.09942817687988281,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.0525202751159668,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.352296590805054,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 3.3147945404052734,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 49.58300733566284,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 7.100571393966675,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.2177162170410156,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.320207834243774,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.148928880691528,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.384126424789429,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.491428852081299,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.324352025985718,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.274658679962158,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.43937373161316,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.220174551010132,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 5.377017974853516,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.147099733352661,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 8.92949914932251,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 11.690670251846313,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 5.085403680801392,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 42.78577136993408,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 71.37550830841064,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 4.260239839553833,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 167.0653531551361,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 92.30055356025696,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.375107049942017,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.08470845222473145,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.18302249908447266,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 1.974177360534668,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 5.960817337036133,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 2.8681302070617676,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 22.98660135269165,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 7.889851331710815,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 4.534005403518677,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 4.321255922317505,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 5.861732244491577,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 6.961050271987915,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 23.847599744796753,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 6.081596612930298,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 6.068760395050049,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 9.876292705535889,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 35.6728835105896,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 69.53975343704224,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 4.029356241226196,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 3.3641247749328613,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 3.289821147918701,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 21.2557590007782,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 57.876848220825195,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 3.4587676525115967,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 1.2662255764007568,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 7.3580451011657715,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 12.939869165420532,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 26.29369354248047,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 0.6467728614807129,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 79.88993215560913,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 39.804054737091064,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 26.952646017074585,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 24.729527950286865,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 6.2497923374176025,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 8.541147708892822,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 9.397590637207031,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.101196050643921,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 3.8682661056518555,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 12.859099626541138,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 2.9193990230560303,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 4.374373435974121,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.4370384216308594,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 3.3746979236602783,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 5.771223545074463,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 7.429989576339722,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.3646204471588135,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 175.23315930366516,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 4.732720136642456,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 4.122329473495483,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 3.0946691036224365,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 2.4199020862579346,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.6265206336975098,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 9.63535475730896,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.036070823669433594,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 1.893981695175171,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 24.048769235610962,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.54475474357605,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 5.133415222167969,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.401679277420044,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.5634772777557373,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 2.4880781173706055,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 1.9496111869812012,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 1.8919715881347656,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 1.9016311168670654,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.322894811630249,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.8864445686340332,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.5490846633911133,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.617323637008667,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.3243019580841064,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.172069549560547,
      "error": null,
      "timestamp": "2027-01-02T04:44:47.397515"
    }
  },
  "drifts": {}
};
