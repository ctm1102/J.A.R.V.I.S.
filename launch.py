"""Generic runtime bootstrap; application modules are distributed as bytecode."""
import argparse, datetime, json, math, os, queue, sys, threading, time, tkinter
from tkinter import ttk, messagebox, simpledialog, filedialog
from pathlib import Path
import base64, copy, hashlib, hmac, secrets, sqlite3, uuid, subprocess
import urllib.request, urllib.error, urllib.parse, re, tempfile, dataclasses
import psutil
from cryptography.fernet import Fernet, InvalidToken
import importlib
sys.path.insert(0, str(Path(getattr(sys, "_MEIPASS", Path(__file__).parent)) / "runtime"))
if __name__ == "__main__":
    importlib.import_module("jarvis").main()
