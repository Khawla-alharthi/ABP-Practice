#!/bin/bash

if [[ ! -d certs ]]
then
    mkdir certs
    cd certs/
    if [[ ! -f localhost.pfx ]]
    then
        dotnet dev-certs https -v -ep localhost.pfx -p d74941fc-ad33-4096-8e87-00360a453e42 -t
    fi
    cd ../
fi

docker-compose up -d
