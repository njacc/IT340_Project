!/bin/bash
ssh -i /LOCAL/KEY/PATH \
  -o IdentitiesOnly=yes \
  -o BatchMode=yes \
  [REMOTE_USER]@[REMOTE_IP] 'cat /REMOTE/FILE/PATH' > /LOCAL/FILE/PATH

#This script is meant to pull a specific file to this device via SSH, default port 22
#Duplicate the code above if you want to pull multiple files, really should be a loop but only two or so files are being pulled
