const gulp = require("gulp");
const less = require("gulp-less");

function compilaLess(){
    return gulp.src("src/less/main.less")
    .pipe(less())
    .pipe(gulp.dest("dist/css"));
}
function watch(){
    gulp.watch("src/**/*.less", compilaLess);
}
exports.default = gulp.series(compilaLess, watch);