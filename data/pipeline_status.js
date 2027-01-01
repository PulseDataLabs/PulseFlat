window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2027-01-01T05:08:49.752698",
  "elapsed_seconds": 266.1832845211029,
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
      "elapsed_seconds": 33.897966146469116,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.7905380725860596,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.469531774520874,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 2.566650152206421,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 11.700918674468994,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 18.791258811950684,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 7.63929557800293,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 6.3488757610321045,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 10.1229989528656,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 3.2391533851623535,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 63.71264410018921,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 37.499388456344604,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 141.6265745162964,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 0.02434515953063965,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 1.0767006874084473,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 10.14759111404419,
      "error": "SystemExit(1)",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 3.1935861110687256,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 52.055952310562134,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 6.141394138336182,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.1094913482666016,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 10.213528394699097,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCT1YiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 10.193074703216553,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IlNNTEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 10.074316263198853,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkJEUlgiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 10.138429164886475,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklTRUUiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 10.371978759765625,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCWEwiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 10.117948770523071,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklGTkMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 10.205454349517822,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IkFHRlMiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 10.240602254867554,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 140, in fetch\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/indexProxy/indexCall/GetDownloadPortfolioDay/eyJpbmRleCI6IklCU0QiLCJsYW5ndWFnZSI6InB0LWJyIn0=\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 6.171104431152344,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 1.9545536041259766,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 8.541545391082764,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 7.363235235214233,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 3.8595778942108154,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 42.59621047973633,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 52.761401891708374,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 2.4491147994995117,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 157.43415021896362,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 55.743178844451904,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 12.67933464050293,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 0.10063314437866211,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 0.03464651107788086,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 35, in get_isin_zip\n    resp_meta.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 403 Client Error: Forbidden for url: https://sistemaswebb3-listados.b3.com.br/isinProxy/IsinCall/GetTextDownload/\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 2.0178403854370117,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 5.501616477966309,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 4.1453893184661865,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 67.93262958526611,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 8.099543333053589,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 3.3084115982055664,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 3.6655380725860596,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 4.86417293548584,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 6.163190126419067,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 16.475167751312256,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 5.545336484909058,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 4.896772623062134,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 9.861022233963013,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 54.82983088493347,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 81.52810549736023,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 2.8009674549102783,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 2.8311526775360107,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 5.3823325634002686,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 34.21510076522827,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 63.10011053085327,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 4.666289329528809,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 2.4888916015625,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 3.1181159019470215,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 14.004957914352417,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 28.503092765808105,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_cotahist_anual": {
      "status": "error",
      "elapsed_seconds": 0.1576693058013916,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 313, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 301, in run\n    self._processar_ano(ano)\n    ~~~~~~~~~~~~~~~~~~~^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 172, in _processar_ano\n    df = self.fetch(year)\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 160, in fetch\n    rows, header = capturar(year)\n                   ~~~~~~~~^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_cotahist_anual.py\", line 101, in capturar\n    resp.raise_for_status()\n    ~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1167, in raise_for_status\n    raise HTTPError(http_error_msg, response=self)\nrequests.exceptions.HTTPError: 404 Client Error: Not Found for url: https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_A2027.ZIP\n",
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 67.07366585731506,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 13.006614923477173,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 29.663363933563232,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 26.773385047912598,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 8.016857147216797,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 8.086083889007568,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 9.539538860321045,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 3.831267833709717,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 4.541019439697266,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 12.197320938110352,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 2.660383939743042,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 4.28362774848938,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.39174485206604,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 3.61075758934021,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 5.433426380157471,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 6.783184766769409,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.5030064582824707,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 132.07016396522522,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 2.9831626415252686,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 2.887176513671875,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 2.290478229522705,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 2.1444807052612305,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.657801866531372,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 7.012956619262695,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 0.04566597938537598,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 1.7730615139007568,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 132.84263706207275,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 2.460817575454712,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 4.268971920013428,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.7651102542877197,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.4424984455108643,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 3.6705400943756104,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 2.94496488571167,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.05486798286438,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 1.8531982898712158,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 1.7483327388763428,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.3553133010864258,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.4479832649230957,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.2208914756774902,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 1.9349634647369385,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 1.8308372497558594,
      "error": null,
      "timestamp": "2027-01-01T05:08:49.752964"
    }
  },
  "drifts": {}
};
