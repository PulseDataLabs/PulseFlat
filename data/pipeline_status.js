window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T16:42:40.225335",
  "elapsed_seconds": 376.65399169921875,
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
      "elapsed_seconds": 63.32565236091614,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.1938188076019287,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.336167097091675,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 4.388442516326904,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 25.32332491874695,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 28.977142333984375,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 8.71288776397705,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 6.7743048667907715,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 15.650468111038208,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 4.7923972606658936,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 90.49735760688782,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 54.580018520355225,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 233.9244725704193,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.23910999298095703,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 2.1052002906799316,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.26391053199768,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 3.3211331367492676,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 69.80840516090393,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 8.265053749084473,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.1790809631347656,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.189300537109375,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.18779706954956,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.499058246612549,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.261298894882202,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.252304553985596,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.324033260345459,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.594492673873901,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.11324429512024,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 9.208256244659424,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 1.734572410583496,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 9.619570255279541,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 12.532804489135742,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 8.337854146957397,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 115.61830353736877,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 81.22078514099121,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 4.1760571002960205,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 240.3874237537384,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 102.82336401939392,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.393542051315308,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.06501030921936035,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.18428874015808105,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 3.554213285446167,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 8.279173374176025,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 3.1062209606170654,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 23.8210186958313,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 8.869525909423828,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 5.228137731552124,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 5.018531322479248,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 5.79635214805603,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 6.99793553352356,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 50.73339796066284,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 7.496171474456787,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 8.004295587539673,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 12.740620136260986,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 77.7798376083374,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 105.7822368144989,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 4.78441858291626,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 3.8929684162139893,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 4.433368682861328,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 36.698243379592896,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 76.0258617401123,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 4.633693218231201,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 2.2060554027557373,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 9.404306888580322,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 17.127020120620728,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 37.149163007736206,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 0.2504301071166992,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 174.91915273666382,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 56.8771185874939,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 54.840840578079224,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 38.88472080230713,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 7.251916885375977,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 7.271037340164185,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 7.256959438323975,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 4.181147813796997,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 5.093204021453857,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 19.35177993774414,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 3.4082109928131104,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 4.9927098751068115,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.7215042114257812,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 3.6717629432678223,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 6.435961961746216,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 7.255342721939087,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.8225367069244385,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 319.18234515190125,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 4.73283314704895,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 3.690531015396118,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 3.4517476558685303,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 4.226837396621704,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.6104004383087158,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 7.7801291942596436,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.34647130966186523,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 24.01555371284485,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 61.741870641708374,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 2.7416625022888184,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 3.0022261142730713,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.8583319187164307,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 1.8455994129180908,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.003264904022217,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.9384517669677734,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 3.5062360763549805,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 3.5159530639648438,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 3.2216591835021973,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 3.1566059589385986,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.7351248264312744,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.3732423782348633,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.183062791824341,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.167273759841919,
      "error": null,
      "timestamp": "2027-01-01T16:42:40.225648"
    }
  },
  "drifts": {}
};
