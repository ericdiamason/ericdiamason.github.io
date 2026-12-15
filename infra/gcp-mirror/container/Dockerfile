FROM nginxinc/nginx-unprivileged:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
# build.sh stages exactly the files the production server publishes (see PUBLISH in deploy/pull-deploy.sh).
COPY site/ /usr/share/nginx/html/

EXPOSE 8080
