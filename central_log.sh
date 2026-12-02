#!/bin/bash
cat LOCAL/FILE/PATH | ssh -i /SSH/KEY/PATH \
  -o IdentitiesOnly=yes \
  -o BatchMode=yes \
  user@REMOTE_IP 'cat >> REMOTE/FILE/PATH'
#Must remember to generate keys and give keys to respective VMs
#Must also ensure the VMs are properly configured with UFW
