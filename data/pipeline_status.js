window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2026-12-31T22:56:44.614032",
  "elapsed_seconds": 424.63832426071167,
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
      "elapsed_seconds": 61.64662146568298,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.130157232284546,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.692681074142456,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 3.696624279022217,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 11.026920795440674,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 22.587435960769653,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 8.17417049407959,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 6.805593729019165,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 12.85291314125061,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 4.703808069229126,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 66.9317741394043,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 47.80389380455017,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 261.54582929611206,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.06362223625183105,
      "error": "SystemExit(1)",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.0880317687988281,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.49290418624878,
      "error": "SystemExit(1)",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 3.0199666023254395,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 48.49438738822937,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 7.627919673919678,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.291841983795166,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.475070476531982,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.53288197517395,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.425062656402588,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.687023162841797,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.220288515090942,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.186463356018066,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.46060037612915,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.283942699432373,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 6.236464023590088,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 1.9548583030700684,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 9.798259019851685,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 11.888649940490723,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 3.2366926670074463,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 290.3704307079315,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 85.10364246368408,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 3.6916279792785645,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 268.6485381126404,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 67.91543078422546,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.683343887329102,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.08138370513916016,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.292203426361084,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 2.5975615978240967,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 4.455548048019409,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 2.9969518184661865,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 22.9123477935791,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 10.171801567077637,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 4.4023756980896,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 4.723214149475098,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 5.7109904289245605,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 6.946359634399414,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 52.132699728012085,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 6.427911758422852,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 5.544371604919434,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 15.563018798828125,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 121.63166499137878,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 135.11092853546143,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 6.291367053985596,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 5.682544946670532,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 12.213332891464233,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 65.42389559745789,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 75.14237833023071,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 13.169955968856812,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 3.4703197479248047,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 12.699615716934204,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 14.071821928024292,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 25.736011028289795,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_cotahist_anual": {
      "status": "success",
      "elapsed_seconds": 372.3480932712555,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 231.10506296157837,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 48.18035364151001,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 37.16224932670593,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 30.360869646072388,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 6.860483646392822,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 7.491548299789429,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 7.02181077003479,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.6378393173217773,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 4.398825407028198,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 12.797109603881836,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 3.5752458572387695,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 4.795181512832642,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.3902523517608643,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 3.2655344009399414,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 5.965598821640015,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 7.407565116882324,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.5695295333862305,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 149.60402917861938,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 2.886134624481201,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 2.3929319381713867,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 2.3302338123321533,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 2.987995147705078,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.6062674522399902,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 9.022377729415894,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.06291770935058594,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 1.9449982643127441,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 19.753581285476685,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 2.9091219902038574,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 3.942592144012451,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.194200277328491,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.1341769695281982,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 2.6168272495269775,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.5616323947906494,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.454232931137085,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.603625535964966,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 1.8557121753692627,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.6823675632476807,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.8314692974090576,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 3.4589972496032715,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.748293876647949,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.2273385524749756,
      "error": null,
      "timestamp": "2026-12-31T22:56:44.616406"
    }
  },
  "drifts": {}
};
