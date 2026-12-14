window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2026-12-14T08:34:31.590020",
  "elapsed_seconds": 447.065313577652,
  "status": "error",
  "summary": {
    "total": 108,
    "success": 107,
    "failed": 1,
    "drifts": 0
  },
  "scrapers": {
    "onu_pacto_global": {
      "status": "success",
      "elapsed_seconds": 103.46198391914368,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.686249256134033,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 2.2235121726989746,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 2.7506723403930664,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 18.130808115005493,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 2.67510986328125,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 7.257312536239624,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 5.042630910873413,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 11.979730367660522,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 3.5670604705810547,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 92.7279200553894,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 50.16943955421448,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 240.0512659549713,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_fiis": {
      "status": "success",
      "elapsed_seconds": 5.479712247848511,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 4.2796502113342285,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 0.41774725914001465,
      "error": "Traceback (most recent call last):\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1116, in json\n    return complexjson.loads(self.text, **kwargs)\n           ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/json/__init__.py\", line 352, in loads\n    return _default_decoder.decode(s)\n           ~~~~~~~~~~~~~~~~~~~~~~~^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/json/decoder.py\", line 345, in decode\n    obj, end = self.raw_decode(s, idx=_w(s, 0).end())\n               ~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/json/decoder.py\", line 363, in raw_decode\n    raise JSONDecodeError(\"Expecting value\", s, err.value) from None\njson.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)\n\nDuring handling of the above exception, another exception occurred:\n\nTraceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_financeiros.py\", line 129, in fetch\n    df = pd.DataFrame(capturar())\n                      ~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_financeiros.py\", line 81, in capturar\n    dados = resp.json()\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/models.py\", line 1120, in json\n    raise RequestsJSONDecodeError(e.msg, e.doc, e.pos)\nrequests.exceptions.JSONDecodeError: Expecting value: line 1 column 1 (char 0)\n",
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 4.4766130447387695,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 34.54759979248047,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 6.942056655883789,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 2.358240842819214,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_ibov": {
      "status": "success",
      "elapsed_seconds": 4.719339370727539,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_smll": {
      "status": "success",
      "elapsed_seconds": 2.5302493572235107,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "success",
      "elapsed_seconds": 5.304670333862305,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_isee": {
      "status": "success",
      "elapsed_seconds": 3.2616305351257324,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "success",
      "elapsed_seconds": 5.1727705001831055,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "success",
      "elapsed_seconds": 4.505247592926025,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "success",
      "elapsed_seconds": 3.2181591987609863,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "success",
      "elapsed_seconds": 4.187601566314697,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 17.762436866760254,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 1.7850747108459473,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 165.17669987678528,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 16.753177881240845,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 8.002527475357056,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 76.64341425895691,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 234.1356589794159,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 6.730795621871948,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 115.32005715370178,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 159.08286499977112,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 29.733654737472534,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_isin_emissores": {
      "status": "success",
      "elapsed_seconds": 6.72739577293396,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_isin_ativos": {
      "status": "success",
      "elapsed_seconds": 62.133917570114136,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 2.7883975505828857,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 8.589045286178589,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_limites_garantias": {
      "status": "success",
      "elapsed_seconds": 2.9024105072021484,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "success",
      "elapsed_seconds": 23.890316009521484,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 22.52939534187317,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 6.840451002120972,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 5.757402658462524,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 7.11676549911499,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 8.813263654708862,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 78.1685676574707,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 8.913657665252686,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 6.714951515197754,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 15.099034309387207,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 74.692214012146,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 85.79824662208557,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 4.033859968185425,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 3.1606600284576416,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 8.436679124832153,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 25.48361086845398,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 49.435120820999146,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 3.549896478652954,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 1.6712768077850342,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 14.463237047195435,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 23.13493299484253,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 44.48696804046631,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_cotahist_anual": {
      "status": "success",
      "elapsed_seconds": 400.6231939792633,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 171.45520687103271,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 45.769662618637085,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 49.220343351364136,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 28.87606906890869,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 5.0955729484558105,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 6.843074560165405,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 8.027456283569336,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 4.049251317977905,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 3.797229528427124,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 17.104807138442993,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 2.612527847290039,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 3.8625142574310303,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.1201279163360596,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 2.8125152587890625,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 5.49807596206665,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 6.10964822769165,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.4402782917022705,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 378.5442681312561,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 5.84642767906189,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 5.571253776550293,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 4.869243383407593,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 4.667752981185913,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.9242658615112305,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 13.447478294372559,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 4.02297568321228,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 47.5422158241272,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 28.667331218719482,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 4.659551382064819,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 6.752171039581299,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 3.872208833694458,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.029754161834717,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 2.9771509170532227,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 1.958768606185913,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 1.8756859302520752,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.216635227203369,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.1831061840057373,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.0203545093536377,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.5292787551879883,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.815310478210449,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.8248186111450195,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.5341789722442627,
      "error": null,
      "timestamp": "2026-12-14T08:34:31.590596"
    }
  },
  "drifts": {}
};
