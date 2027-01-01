window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T14:22:42.784140",
  "elapsed_seconds": 365.88281059265137,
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
      "elapsed_seconds": 55.1908860206604,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.052112340927124,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.2952208518981934,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 3.5812036991119385,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 24.978313446044922,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 29.99692416191101,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 8.408766508102417,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 6.891159296035767,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 15.739459991455078,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 5.727800369262695,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 90.37468576431274,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 51.63308644294739,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 215.06269192695618,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.14361190795898438,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.7767128944396973,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.305927991867065,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 3.924368143081665,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 61.753530502319336,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 7.94701623916626,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.2088239192962646,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.16687822341919,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.45894169807434,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.360510110855103,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.365479230880737,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.476878643035889,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.555182456970215,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.5212082862854,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.240595579147339,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 7.424481153488159,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 1.8828682899475098,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 9.723362684249878,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 16.731059789657593,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 11.443130016326904,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 117.17142868041992,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 83.49153590202332,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 4.49742579460144,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 244.70754647254944,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 119.86170387268066,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.420268297195435,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.10512495040893555,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.05653095245361328,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 3.4282350540161133,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 9.22524118423462,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 4.7604498863220215,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 22.916468143463135,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 9.173434972763062,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 4.7732603549957275,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 4.5982441902160645,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 5.93755030632019,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 7.323415279388428,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 54.38638949394226,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 9.206478118896484,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 6.016875743865967,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 14.678909540176392,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 84.392160654068,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 93.79417538642883,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 4.187396764755249,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 3.636131525039673,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 7.48687219619751,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 34.14178991317749,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 77.45421433448792,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 5.453202724456787,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 4.245041131973267,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 14.78131103515625,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 16.93136167526245,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 37.70932459831238,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 0.35477232933044434,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 151.27743935585022,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 55.16061520576477,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 52.97184109687805,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 38.54742908477783,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 7.712216854095459,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 8.27041745185852,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 7.772611141204834,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.8077950477600098,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 4.870595455169678,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 19.646379232406616,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 2.6167895793914795,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 4.996491432189941,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.5628159046173096,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 3.9366049766540527,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 6.831186771392822,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 7.601553201675415,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.4630703926086426,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 299.5560038089752,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 4.115299701690674,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 3.5264699459075928,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 3.3049676418304443,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 4.06711483001709,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 3.182734727859497,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 10.734570026397705,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.07555866241455078,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 19.522242546081543,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 69.10641384124756,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.1989662647247314,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 3.048920154571533,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.058166742324829,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.334590435028076,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.5703165531158447,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.610262632369995,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.519533395767212,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.0393006801605225,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.1275322437286377,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.024852991104126,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.2499678134918213,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.321258783340454,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.0327985286712646,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 1.7798898220062256,
      "error": null,
      "timestamp": "2027-01-01T14:22:42.784477"
    }
  },
  "drifts": {}
};
