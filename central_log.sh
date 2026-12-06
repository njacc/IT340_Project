!/bin/bash
ssh -i /LOCAL/KEY/PATH \
  -o IdentitiesOnly=yes \
  -o BatchMode=yes \
  [REMOTE_USER]@[REMOTE_IP] 'cat /REMOTE/FILE/PATH' > /LOCAL/FILE/PATH

#Command above is to pull a specific file to this device

#Make sure the file actually exists locally and remotely first
#Files need to be readable AND writeable on the local machine you want to pull TO
#Files and directories on REMOTE machine must be readable and executable! (Number 5 for permission chm>

#Must remember to generate keys and give keys to respective VMs
#Must also ensure the VMs are properly configured with UFW

##### Some instruction commands: #####
#ssh-keygen -t ed25519 -f ~/.ssh/gs_ed25519 /// Generates a private key
#ssh-copy-id -i ~/.ssh/gs_ed25519.pub [USER]@[REMOTE_IP] /// Copies the public key to another device
#Set the path to the user`s key, such as /home/user/.ssh/gs_ed25519

##### Create a cronjob to automate it #####
#crontab -e
#* * * * * /FILE/PATH/TO/THIS/SCRIPT /// Set preferably to 0 0 * * *, occurs specifically at midnight
#Make sure it is executable and has the valid permissions
#chmod +x script.sh
#chmod 711 script.sh

##### Some troubleshooting notes #####
#Check if the Apache2 log file is empty
#Check if the conf-available for the log is actually working
#Check if permissions are properly set
#May need to restart Apache2 service - '{sudo} systemctl restart apache2'
