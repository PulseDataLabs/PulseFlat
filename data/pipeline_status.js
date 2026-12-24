window.PULSEFLAT_PIPELINE_STATUS = {
  "timestamp": "2026-12-24T13:28:50.672759",
  "elapsed_seconds": 484.9380600452423,
  "status": "error",
  "summary": {
    "total": 108,
    "success": 94,
    "failed": 14,
    "drifts": 0
  },
  "scrapers": {
    "onu_pacto_global": {
      "status": "success",
      "elapsed_seconds": 56.069941997528076,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_indicadores": {
      "status": "success",
      "elapsed_seconds": 2.7169430255889893,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_projecoes": {
      "status": "success",
      "elapsed_seconds": 3.3838508129119873,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_titulos_publicos": {
      "status": "success",
      "elapsed_seconds": 4.103424549102783,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_debentures": {
      "status": "success",
      "elapsed_seconds": 18.360175848007202,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_ima_completo": {
      "status": "success",
      "elapsed_seconds": 26.876768350601196,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_550": {
      "status": "success",
      "elapsed_seconds": 9.2538321018219,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_idka": {
      "status": "success",
      "elapsed_seconds": 7.647006511688232,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_ranking_global": {
      "status": "success",
      "elapsed_seconds": 14.180451393127441,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_matriz_probabilidade_resgate": {
      "status": "success",
      "elapsed_seconds": 5.792589902877808,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_indice_imab": {
      "status": "success",
      "elapsed_seconds": 71.47276473045349,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "debentures_emissoes_caracteristicas": {
      "status": "success",
      "elapsed_seconds": 64.55465006828308,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "debentures_mercado_secundario_precos_negociacao": {
      "status": "success",
      "elapsed_seconds": 312.01241660118103,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_fiis": {
      "status": "error",
      "elapsed_seconds": 2.5771188735961914,
      "error": "SystemExit(1)",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_etfs": {
      "status": "success",
      "elapsed_seconds": 5.150070428848267,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_indicadores_financeiros": {
      "status": "error",
      "elapsed_seconds": 16.04159641265869,
      "error": "SystemExit(1)",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_bdi_di_over": {
      "status": "success",
      "elapsed_seconds": 4.211909770965576,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_bdi_trades_acoes": {
      "status": "success",
      "elapsed_seconds": 3.930964708328247,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_bmf_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 24.429722785949707,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_series_historicas": {
      "status": "success",
      "elapsed_seconds": 3.6318609714508057,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_ibov": {
      "status": "error",
      "elapsed_seconds": 17.807007551193237,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_smll": {
      "status": "error",
      "elapsed_seconds": 16.339614391326904,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_bdrx": {
      "status": "error",
      "elapsed_seconds": 16.226640224456787,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_isee": {
      "status": "error",
      "elapsed_seconds": 18.16998267173767,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_ibxl": {
      "status": "error",
      "elapsed_seconds": 17.90899920463562,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_ifnc": {
      "status": "error",
      "elapsed_seconds": 15.897288799285889,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_agfs_iagro": {
      "status": "error",
      "elapsed_seconds": 16.98302936553955,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteira_teorica_ibsd": {
      "status": "error",
      "elapsed_seconds": 17.382697820663452,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 146, in fetch\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/generic_scraper.py\", line 139, in fetch\n    resp = session.get(url, timeout=120)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_titulos_negociaveis": {
      "status": "success",
      "elapsed_seconds": 8.845630884170532,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bcb_ptax": {
      "status": "success",
      "elapsed_seconds": 2.3801522254943848,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bcb_sgs": {
      "status": "success",
      "elapsed_seconds": 10.194311618804932,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_balancetes_bancos": {
      "status": "success",
      "elapsed_seconds": 12.119184255599976,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_conglomerados": {
      "status": "success",
      "elapsed_seconds": 4.601973533630371,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_parcelas_capital_basileia": {
      "status": "success",
      "elapsed_seconds": 145.38795709609985,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_negociacao_tpf": {
      "status": "success",
      "elapsed_seconds": 214.88730549812317,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ibge_sidra": {
      "status": "success",
      "elapsed_seconds": 4.064119577407837,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "cvm_fundos_informe_diario": {
      "status": "success",
      "elapsed_seconds": 327.1232578754425,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "cvm_fundos_classe": {
      "status": "success",
      "elapsed_seconds": 263.59935998916626,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_carteiras_teoricas": {
      "status": "success",
      "elapsed_seconds": 51.79806041717529,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_isin_emissores": {
      "status": "error",
      "elapsed_seconds": 1.6087532043457031,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 133, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 78, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_emissores.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 34, in get_isin_zip\n    resp_meta = session.get(url_meta, timeout=30)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_isin_ativos": {
      "status": "error",
      "elapsed_seconds": 1.7138946056365967,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 201, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 123, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_isin_ativos.py\", line 39, in fetch\n    zip_content = get_isin_zip(session)\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/b3_helpers.py\", line 34, in get_isin_zip\n    resp_meta = session.get(url_meta, timeout=30)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_classificacao_setorial": {
      "status": "success",
      "elapsed_seconds": 1.58658766746521,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "cvm_cadastro_companhias_abertas": {
      "status": "success",
      "elapsed_seconds": 7.540584325790405,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_limites_garantias": {
      "status": "error",
      "elapsed_seconds": 1.8491754531860352,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_limites_garantias.py\", line 194, in fetch\n    return capturar()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_limites_garantias.py\", line 125, in capturar\n    resp = session.get(URL_PAGINA, timeout=60)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_indicadores_economicos_fwf": {
      "status": "error",
      "elapsed_seconds": 1.9226529598236084,
      "error": "Traceback (most recent call last):\n  File \"/home/runner/work/PulseFlat/PulseFlat/run_all.py\", line 237, in run_scraper\n    getattr(mod, class_name)().run()\n    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 238, in run\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/utils/base.py\", line 110, in run\n    df = self.fetch()\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_economicos_fwf.py\", line 98, in fetch\n    rows, header = capturar(self.target_date)\n                   ~~~~~~~~^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/scrapers/b3_indicadores_economicos_fwf.py\", line 55, in capturar\n    resp = session.get(url, timeout=180)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 671, in get\n    return self.request(\"GET\", url, params=params, **kwargs)\n           ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 92, in _patched_request\n    raise e\n  File \"/home/runner/work/PulseFlat/PulseFlat/utils/base.py\", line 83, in _patched_request\n    resp = _orig_request(self, method, url, *args, **kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 651, in request\n    resp = self.send(prep, **send_kwargs)\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 805, in send\n    history = [resp for resp in gen]\n                                ^^^\n  File \"/opt/hostedtoolcache/Python/3.13.18/x64/lib/python3.13/site-packages/requests/sessions.py\", line 217, in resolve_redirects\n    raise TooManyRedirects(\n        f\"Exceeded {self.max_redirects} redirects.\", response=resp\n    )\nrequests.exceptions.TooManyRedirects: Exceeded 30 redirects.\n",
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_fundos_listados": {
      "status": "success",
      "elapsed_seconds": 20.33072805404663,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_calendario": {
      "status": "success",
      "elapsed_seconds": 6.208817720413208,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_comercio_exterior": {
      "status": "success",
      "elapsed_seconds": 8.116106033325195,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_fbcf": {
      "status": "success",
      "elapsed_seconds": 7.991010427474976,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_macroeconomia": {
      "status": "success",
      "elapsed_seconds": 8.997707843780518,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_mercados_diarios": {
      "status": "success",
      "elapsed_seconds": 133.50711965560913,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_precos_inflacao": {
      "status": "success",
      "elapsed_seconds": 8.909649848937988,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_producao_mineral": {
      "status": "success",
      "elapsed_seconds": 12.65438175201416,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "ipea_taxas_juros": {
      "status": "success",
      "elapsed_seconds": 45.63429927825928,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_acoes_brasileiras": {
      "status": "success",
      "elapsed_seconds": 86.37552857398987,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_acoes_internacionais": {
      "status": "success",
      "elapsed_seconds": 90.08469009399414,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_cambio_moedas": {
      "status": "success",
      "elapsed_seconds": 5.672561168670654,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_commodities": {
      "status": "success",
      "elapsed_seconds": 4.978469371795654,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_criptoativos": {
      "status": "success",
      "elapsed_seconds": 9.641383647918701,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_etfs": {
      "status": "success",
      "elapsed_seconds": 42.867915391922,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_fiis_fiagros": {
      "status": "success",
      "elapsed_seconds": 69.04890561103821,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_indices_globais": {
      "status": "success",
      "elapsed_seconds": 6.521950721740723,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "yahoo_renda_fixa": {
      "status": "success",
      "elapsed_seconds": 3.6774139404296875,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "wikipedia_global_indices": {
      "status": "success",
      "elapsed_seconds": 4.56877589225769,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_bdi_etfrf": {
      "status": "success",
      "elapsed_seconds": 9.05052661895752,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_cotahist_diario": {
      "status": "success",
      "elapsed_seconds": 22.3360333442688,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_cotahist_anual": {
      "status": "success",
      "elapsed_seconds": 419.316068649292,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "debentures_mercado_secundario_precos_negociacao_api": {
      "status": "success",
      "elapsed_seconds": 218.46408009529114,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "debentures_emissoes_caracteristicas_api": {
      "status": "success",
      "elapsed_seconds": 58.11650061607361,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_cri_cra_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 47.49678659439087,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_letras_financeiras": {
      "status": "success",
      "elapsed_seconds": 32.1424503326416,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_fidc_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 9.430954217910767,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_curvas_credito": {
      "status": "success",
      "elapsed_seconds": 10.863095045089722,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_curvas_juros_ettj": {
      "status": "success",
      "elapsed_seconds": 10.926844120025635,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_indice_ida": {
      "status": "success",
      "elapsed_seconds": 4.524052858352661,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_indices_ima_resultados": {
      "status": "success",
      "elapsed_seconds": 5.053364038467407,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_titulos_publicos_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 17.330338954925537,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_titulos_publicos_vna": {
      "status": "success",
      "elapsed_seconds": 3.0853660106658936,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_indices_idka_resultados": {
      "status": "success",
      "elapsed_seconds": 5.416742324829102,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_projecoes_inflacao": {
      "status": "success",
      "elapsed_seconds": 2.7420809268951416,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_indices_carteira_teorica_ima": {
      "status": "success",
      "elapsed_seconds": 3.8809361457824707,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_indices_carteira_teorica_ida": {
      "status": "success",
      "elapsed_seconds": 5.649433374404907,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_curvas_juros_parametros_svensson": {
      "status": "success",
      "elapsed_seconds": 8.31088399887085,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_titulos_publicos_estimativa_selic": {
      "status": "success",
      "elapsed_seconds": 2.8468995094299316,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "anbima_reune_negociacoes": {
      "status": "success",
      "elapsed_seconds": 112.53408312797546,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "fred_us_treasuries_yield_curve": {
      "status": "success",
      "elapsed_seconds": 4.351890802383423,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "fred_global_liquidity_credit_spreads": {
      "status": "success",
      "elapsed_seconds": 4.838299989700317,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "fred_us_macro_indicators": {
      "status": "success",
      "elapsed_seconds": 4.29523229598999,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_bdi_derivativos_resumo": {
      "status": "success",
      "elapsed_seconds": 18.1994845867157,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_opcoes_posicoes_resumo": {
      "status": "success",
      "elapsed_seconds": 1.4285473823547363,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_opcoes_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 9.901889562606812,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_valor_mercado_empresas": {
      "status": "success",
      "elapsed_seconds": 1.5444231033325195,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_cadastro_instituicoes": {
      "status": "success",
      "elapsed_seconds": 15.688201427459717,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "b3_termo_posicoes_aberto": {
      "status": "success",
      "elapsed_seconds": 79.87710618972778,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "fred_brazil_export_commodities": {
      "status": "success",
      "elapsed_seconds": 3.8090596199035645,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "fred_brazil_macro_fx_and_cycles": {
      "status": "success",
      "elapsed_seconds": 4.516448497772217,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_emissoes": {
      "status": "success",
      "elapsed_seconds": 2.2979886531829834,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_estoque": {
      "status": "success",
      "elapsed_seconds": 2.098417282104492,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_estoque_emissor": {
      "status": "success",
      "elapsed_seconds": 2.361337184906006,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_estoque_indexador": {
      "status": "success",
      "elapsed_seconds": 1.9759373664855957,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_estoque_natureza_detentor": {
      "status": "success",
      "elapsed_seconds": 2.6812121868133545,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.265418291091919,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_mercado_secundario": {
      "status": "success",
      "elapsed_seconds": 2.1245522499084473,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_prazo_emissoes": {
      "status": "success",
      "elapsed_seconds": 1.9076480865478516,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_prazo_vencimento": {
      "status": "success",
      "elapsed_seconds": 2.4730637073516846,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lf_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 1.8566007614135742,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lfs_estoque_segmento": {
      "status": "success",
      "elapsed_seconds": 2.6340253353118896,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    },
    "bacen_lfs_prazo_vencimento_segmento": {
      "status": "success",
      "elapsed_seconds": 2.0370395183563232,
      "error": null,
      "timestamp": "2026-12-24T13:28:50.675070"
    }
  },
  "drifts": {}
};
