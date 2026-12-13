require 'webrick'
server = WEBrick::HTTPServer.new(Port: 4567)
server.mount_proc '/' do |req, res|
    res.body ="<h1>No to Digital ID </h1>"
end
server.start