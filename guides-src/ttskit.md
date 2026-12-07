# TTSKit

Persian and multilingual speech from one Python API.

## Start with this

The published 1.1.4 package was installed in a fresh environment; the pinned Persian Piper model was verified and a 7.198-second WAV produced.

[Authoritative setup and limitations](https://github.com/dibbed/TTSKit-multi-engine-tts/blob/main/docs/piper_setup.md) · [Repository](https://github.com/dibbed/TTSKit-multi-engine-tts) · [Report actual setup friction](https://github.com/dibbed/TTSKit-multi-engine-tts/issues/new/choose)

## Offline Python example

In a fresh Python 3.11/3.12 environment, install the optional Piper runtime and download/verify the voice. Set the model directory and disable cloud fallback before downloading or synthesizing. For example, in PowerShell:

```powershell
$env:PIPER_MODEL_PATH = "./models/piper"
$env:PIPER_ENABLED = "true"
$env:FALLBACK_ENABLED = "false"
```

In a POSIX shell, use `export PIPER_MODEL_PATH=./models/piper PIPER_ENABLED=true FALLBACK_ENABLED=false`. The pinned model download needs network access once.

```sh
python -m pip install "ttskit-multi-engine[piper]==1.1.4"
python -m ttskit.model_store download fa_IR-amir-medium
python -m ttskit.model_store verify fa_IR-amir-medium
```

```python
from ttskit import synth
audio = synth("سلام دنیا", lang="fa", engine="piper", output_format="wav")
audio.save("speech.wav")
```

The same SDK call was verified with a longer Persian sentence on December 7, 2026. See the [sample gallery](https://dibbed.github.io/try/#speech). Review the model's separate terms and configuration in the repository before redistribution.

## Scope

Consult the repository's license, evidence and known limitations before reuse. No paid service, private credentials, user accounts or production systems are required to read this guide.
