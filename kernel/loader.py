import importlib
import pkgutil
import commands as commands

_loaded_modules = set()


def load_commands():
    """
    Imports all command modules so decorators register them.
    """

    for module_info in pkgutil.iter_modules(commands.__path__):
        module_name = f"commands.{module_info.name}"

        if module_name in _loaded_modules:
            continue

        importlib.import_module(module_name)
        _loaded_modules.add(module_name)