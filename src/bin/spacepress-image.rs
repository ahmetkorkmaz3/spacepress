//! WordPress hosts can install just the Takumi renderer and use the same SP_IMAGE_BINARY protocol.
fn main() -> Result<(), String> {
    if !std::env::args_os().skip(1).eq(["render-image"]) {
        return Err("Usage: spacepress-image render-image".into());
    }
    spacepress::og::render_image(std::io::stdin().lock(), std::io::stdout().lock())
}
