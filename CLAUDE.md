
## Termux environment
- NEVER write to /tmp — it's not writable in Termux (Permission denied).
- Temp files go to ~/tmp or $PREFIX/tmp. Use TMPDIR if set.
