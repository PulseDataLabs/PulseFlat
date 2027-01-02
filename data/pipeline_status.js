window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T22:57:32.967441",
  "elapsed_seconds": 346.26099467277527,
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
      "elapsed_seconds": 57.91584515571594,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 3.6047592163085938,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 3.4515151977539062,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 3.7766292095184326,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 15.26846957206726,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 26.459983110427856,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 10.106412410736084,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 9.544788360595703,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 16.061030864715576,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 6.1602256298065186,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 79.18915557861328,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 49.62169575691223,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 194.9950475692749,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.07312273979187012,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.2083039283752441,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.339803457260132,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 4.486581802368164,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 78.59481072425842,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 8.63036036491394,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.2799243927001953,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.28517484664917,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.481796026229858,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.476959228515625,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.60629677772522,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.3930823802948,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.27499508857727,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.43543004989624,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.554198265075684,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 10.017032384872437,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.619445562362671,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 12.109213829040527,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 17.7880916595459,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 10.12546992301941,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 116.28014969825745,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 97.91387462615967,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 5.0932111740112305,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 236.42066264152527,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 129.3681297302246,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 13.278741359710693,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.10813426971435547,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.08459973335266113,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 4.395299434661865,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 7.653721332550049,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 4.444175720214844,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 25.596168994903564,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 9.17035698890686,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 6.396227598190308,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 5.8532702922821045,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 8.08006763458252,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 11.50423812866211,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 39.38635015487671,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 8.801568508148193,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 6.998508930206299,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 15.36719560623169,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 40.4304416179657,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 64.12458324432373,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 3.2897586822509766,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 3.2681033611297607,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 4.61681604385376,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 23.58639097213745,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 58.020920515060425,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 4.034506320953369,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 1.854886770248413,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 6.666243553161621,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 19.427886486053467,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 34.46038103103638,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 1.0855121612548828,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 118.00122117996216,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 50.832295417785645,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 28.879676818847656,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 36.7417426109314,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 11.69130802154541,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 13.17512822151184,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 14.009825706481934,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 4.461355209350586,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 5.793745517730713,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 19.70174765586853,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 4.27353310585022,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 5.668810844421387,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 3.456752300262451,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 4.918089151382446,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 8.358662605285645,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 11.388318061828613,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 3.5825185775756836,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 245.0046136379242,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 4.216943264007568,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 4.661380767822266,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 3.439936399459839,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 4.179440259933472,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 2.2968058586120605,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 9.252962112426758,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.10225272178649902,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 3.1153900623321533,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 26.83851933479309,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.8595566749572754,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 5.760431528091431,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 5.034368991851807,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 5.104769229888916,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.918941020965576,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 3.4157447814941406,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 4.169378042221069,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.779484272003174,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 3.276254653930664,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 3.2296056747436523,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 3.9312744140625,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 3.5292649269104004,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 3.45678448677063,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 3.614957332611084,
      "error": null,
      "timestamp": "2027-01-01T22:57:32.967761"
    }
  },
  "drifts": {}
};
